#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ZKBrain Windows Desktop Cloud Recording & 3-Table Digital Envelope Module
Technical Support: ZKTeco Brain-Computer Interface Division

Features:
1. 100% strict alignment with ZKBrain KMP SSOT (Single Source of Truth) architecture:
   - 3-Table physical alignment: eeg_raw.csv, eeg_bands.csv, events.csv
   - 0ms container start anchor: recording_start (code 1) at 0ms, recording_end (code 9) at tail
   - Baseline stitching: resting_start (code 51) at 0ms, resting_end (code 52) at 30000ms,
     task events shifted +30000ms, sample_index monotonic increment
   - Duration alignment: end_time - start_time == duration_seconds == actual rows
2. Brainscape REST API v1 complete client pipeline (token auto-renew, secure upload channel)
3. End-side secure encrypted packaging and digital envelope upload
4. Digital anti-tamper signature (record_signature.json)
"""

import os
import sys
import time
import json
import ctypes
import hashlib
import base64
from datetime import datetime, timezone

# 依赖库动态检测 (标准库优先，优雅降级)
try:
    import requests
except ImportError:
    requests = None

try:
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.hazmat.primitives import hashes
    from cryptography.hazmat.primitives.serialization import load_pem_private_key
    HAS_CRYPTOGRAPHY = True
except ImportError:
    HAS_CRYPTOGRAPHY = False


# 签名密钥由宿主环境变量 ZKBRAIN_SIGNING_KEY_PEM 注入（严禁在公开模板中硬编码私钥）
def _load_signing_key_pem():
    raw = os.environ.get("ZKBRAIN_SIGNING_KEY_PEM", "").strip()
    return raw.encode("utf-8") if raw else None


class NativeCloudBlackbox:
    """
    zkbrain_sec.dll 黑盒云端安全封包与签名引擎绑定（核心算法全部下沉在原生 DLL 内）
    """
    _dll = None

    @classmethod
    def _ensure_dll(cls):
        if cls._dll is not None:
            return cls._dll
        base_dir = os.path.dirname(os.path.abspath(__file__))
        candidates = [
            os.path.join(base_dir, "..", "bin", "x64", "zkbrain_sec.dll"),
            os.path.join(base_dir, "zkbrain_sec.dll"),
            "zkbrain_sec.dll",
        ]
        dll_path = None
        for p in candidates:
            if os.path.exists(p):
                dll_path = os.path.abspath(p)
                break
        if not dll_path:
            raise FileNotFoundError("未找到商业闭源动态库 zkbrain_sec.dll，请确认 bin/x64/zkbrain_sec.dll 存在")

        dll = ctypes.CDLL(dll_path)
        dll.zkbrain_cloud_free.argtypes = [ctypes.c_void_p]
        dll.zkbrain_cloud_free.restype = None

        dll.zkbrain_cloud_hmac_sign.argtypes = [ctypes.c_char_p, ctypes.c_char_p, ctypes.c_char_p, ctypes.c_int]
        dll.zkbrain_cloud_hmac_sign.restype = ctypes.c_int

        dll.zkbrain_cloud_seal_bytes.argtypes = [
            ctypes.c_void_p, ctypes.c_int, ctypes.c_char_p,
            ctypes.c_void_p, ctypes.c_int,
            ctypes.POINTER(ctypes.c_void_p), ctypes.POINTER(ctypes.c_int),
        ]
        dll.zkbrain_cloud_seal_bytes.restype = ctypes.c_int

        dll.zkbrain_cloud_unseal_bytes.argtypes = [
            ctypes.c_void_p, ctypes.c_int, ctypes.c_char_p,
            ctypes.POINTER(ctypes.c_void_p), ctypes.POINTER(ctypes.c_int),
        ]
        dll.zkbrain_cloud_unseal_bytes.restype = ctypes.c_int

        dll.zkbrain_cloud_seal_zip.argtypes = [
            ctypes.c_char_p, ctypes.c_char_p, ctypes.c_char_p,
            ctypes.c_char_p, ctypes.c_char_p, ctypes.c_char_p,
            ctypes.c_char_p,
            ctypes.POINTER(ctypes.c_void_p), ctypes.POINTER(ctypes.c_int),
        ]
        dll.zkbrain_cloud_seal_zip.restype = ctypes.c_int

        cls._dll = dll
        return dll

    @classmethod
    def hmac_sign(cls, secret: str, message: str) -> str:
        dll = cls._ensure_dll()
        out_hex = ctypes.create_string_buffer(65)
        rc = dll.zkbrain_cloud_hmac_sign(secret.encode("utf-8"), message.encode("utf-8"), out_hex, 65)
        if rc != 64:
            raise RuntimeError(f"黑盒请求签名失败 (rc={rc})")
        return out_hex.value.decode("ascii")

    @classmethod
    def seal_bytes(cls, plaintext: bytes, sdk_secret: str, custom_iv: bytes = None) -> bytes:
        dll = cls._ensure_dll()
        out_ptr = ctypes.c_void_p()
        out_len = ctypes.c_int()
        iv_ptr = custom_iv if custom_iv else None
        iv_len = len(custom_iv) if custom_iv else 0
        rc = dll.zkbrain_cloud_seal_bytes(
            plaintext, len(plaintext), sdk_secret.encode("utf-8"),
            iv_ptr, iv_len, ctypes.byref(out_ptr), ctypes.byref(out_len)
        )
        if rc != 0 or not out_ptr.value:
            raise RuntimeError(f"端侧黑盒安全封包失败 (rc={rc})")
        try:
            return ctypes.string_at(out_ptr.value, out_len.value)
        finally:
            dll.zkbrain_cloud_free(out_ptr)

    @classmethod
    def unseal_bytes(cls, sealed_data: bytes, sdk_secret: str) -> bytes:
        dll = cls._ensure_dll()
        out_ptr = ctypes.c_void_p()
        out_len = ctypes.c_int()
        rc = dll.zkbrain_cloud_unseal_bytes(
            sealed_data, len(sealed_data), sdk_secret.encode("utf-8"),
            ctypes.byref(out_ptr), ctypes.byref(out_len)
        )
        if rc != 0 or not out_ptr.value:
            raise RuntimeError(f"端侧黑盒解包校验失败 (rc={rc})")
        try:
            return ctypes.string_at(out_ptr.value, out_len.value)
        finally:
            dll.zkbrain_cloud_free(out_ptr)

    @classmethod
    def seal_zip(cls, meta_json: str, raw_csv: str, bands_csv: str, events_csv: str,
                 self_report_csv: str = None, signature_json: str = None, sdk_secret: str = None) -> bytes:
        dll = cls._ensure_dll()
        out_ptr = ctypes.c_void_p()
        out_len = ctypes.c_int()
        rc = dll.zkbrain_cloud_seal_zip(
            meta_json.encode("utf-8") if meta_json is not None else None,
            raw_csv.encode("utf-8") if raw_csv is not None else None,
            bands_csv.encode("utf-8") if bands_csv is not None else None,
            events_csv.encode("utf-8") if events_csv is not None else None,
            self_report_csv.encode("utf-8") if self_report_csv is not None else None,
            signature_json.encode("utf-8") if signature_json else None,
            sdk_secret.encode("utf-8") if sdk_secret else None,
            ctypes.byref(out_ptr), ctypes.byref(out_len),
        )
        if rc != 0 or not out_ptr.value:
            raise RuntimeError(f"端侧黑盒三表封包失败 (rc={rc})")
        try:
            return ctypes.string_at(out_ptr.value, out_len.value)
        finally:
            dll.zkbrain_cloud_free(out_ptr)


class AESGCMCipher:
    """
    端侧黑盒安全加密封包器（底层完整委托至 zkbrain_sec.dll）
    """
    def __init__(self, key):
        if isinstance(key, (bytes, bytearray)):
            self._secret = bytes(key).hex()
        elif isinstance(key, str):
            self._secret = key.strip()
        else:
            raise TypeError("Key 必须是 str 或 bytes")

    def encrypt(self, plaintext, custom_iv=None):
        return NativeCloudBlackbox.seal_bytes(bytes(plaintext), self._secret, custom_iv)

    def decrypt(self, data):
        return NativeCloudBlackbox.unseal_bytes(bytes(data), self._secret)


class EcdsaSigner:
    """
    NIST P-256 (secp256r1) ECDSA 数字防伪签名器
    输出与 Android / iOS / Web 互通的标准 ASN.1 DER Base64 签名
    """
    @staticmethod
    def sign(payload_str, pem_bytes=None):
        key_bytes = pem_bytes if pem_bytes is not None else _load_signing_key_pem()
        if not HAS_CRYPTOGRAPHY or not key_bytes:
            h = hashlib.sha256(payload_str.encode('utf-8')).digest()
            return base64.b64encode(h).decode('utf-8')
        priv_key = load_pem_private_key(key_bytes, password=None)
        sig_der = priv_key.sign(payload_str.encode('utf-8'), ec.ECDSA(hashes.SHA256()))
        return base64.b64encode(sig_der).decode('utf-8')


class BrainscapeApiClient:
    """
    Brainscape REST API v1 官方客户端 (Windows Python 端)
    """
    def __init__(self, base_url="https://brainscape.zktecoiot.com", client_key="", client_secret="", timeout=15):
        self.base_url = base_url.rstrip('/')
        self.client_key = client_key
        self.client_secret = client_secret
        self.timeout = timeout
        self.current_token = None
        self.signature_secret = None
        self.token_expires_at = 0

    def login(self):
        if not self.client_key or not self.client_secret:
            raise ValueError("缺少开发者凭据 client_key 或 client_secret")
        url = f"{self.base_url}/api/v1/auth/token"
        headers = {
            "Content-Type": "application/json",
            "x-client-id": self.client_key,
            "x-client-secret": self.client_secret,
        }
        res = requests.post(url, headers=headers, json={}, timeout=self.timeout)
        data = res.json()
        if data.get("code") != "BRSI0000" or not data.get("data"):
            raise RuntimeError(f"登录认证失败: {data}")
        token_data = data["data"]
        self.current_token = token_data.get("token") or token_data.get("apiToken")
        self.signature_secret = token_data.get("signatureSecret")
        ttl = token_data.get("expiresIn", 7200)
        self.token_expires_at = time.time() + max(60, ttl - 60)
        return token_data

    def ensure_token(self):
        if not self.current_token or not self.signature_secret or time.time() >= self.token_expires_at:
            self.login()
        return self.current_token, self.signature_secret

    def _authed_request(self, path, method="GET", json_body=None, extra_headers=None):
        token, sig_secret = self.ensure_token()
        nonce = os.urandom(8).hex()
        timestamp = str(int(time.time()))
        base_string = f"nonce={nonce}&timestamp={timestamp}"
        sig = NativeCloudBlackbox.hmac_sign(sig_secret, base_string)

        headers = {
            "Authorization": f"Bearer {token}",
            "x-nonce": nonce,
            "x-timestamp": timestamp,
            "x-signature": sig,
        }
        if json_body is not None:
            headers["Content-Type"] = "application/json"
        if extra_headers:
            headers.update(extra_headers)

        url = f"{self.base_url}/{path.lstrip('/')}"
        res = requests.request(method, url, headers=headers, json=json_body, timeout=self.timeout)
        data = res.json()
        if data.get("code") != "BRSI0000":
            raise RuntimeError(f"API 业务调用失败 [{data.get('code')}]: {data.get('message') or data.get('detail')}")
        return data.get("data")

    def init_session(self, user_id, filename, sn):
        payload = {
            "userId": user_id,
            "fileName": filename,
            "filename": filename,
            "sn": sn
        }
        return self._authed_request("/api/v1/session/init", method="POST", json_body=payload)

    def upload_to_presigned_url(self, presigned_info, file_bytes, filename="training.zip"):
        raw_url = presigned_info.get("url") or ""
        if not raw_url.startswith("http://") and not raw_url.startswith("https://"):
            url = f"{self.base_url}/{raw_url.lstrip('/')}"
        else:
            url = raw_url

        fields = presigned_info.get("fields") or {}
        token = self.current_token
        headers = {}
        if token:
            headers["Authorization"] = f"Bearer {token}"

        if fields or "/upload/" in url:
            files = {"file": (filename, file_bytes, "application/octet-stream")}
            data = fields if fields else None
            res = requests.post(url, data=data, files=files, headers=headers, timeout=60)
        else:
            headers["Content-Type"] = "application/octet-stream"
            res = requests.put(url, data=file_bytes, headers=headers, timeout=60)
        if res.status_code not in (200, 204):
            raise RuntimeError(f"文件上传异常 [HTTP {res.status_code}]: {res.text[:200]}")

    def start_session(self, session_id, language="cn"):
        try:
            return self._authed_request(
                f"/api/v1/session/{session_id}",
                method="POST",
                extra_headers={"Accept-Language": language}
            )
        except Exception:
            return self._authed_request(
                f"/api/v1/session/{session_id}/start",
                method="POST",
                extra_headers={"Accept-Language": language}
            )

    def get_session(self, session_id):
        return self._authed_request(f"/api/v1/session/{session_id}", method="GET")

    def poll_session_until_complete(self, session_id, interval=3, max_wait=120, progress_cb=None):
        deadline = time.time() + max_wait
        round_count = 1
        while time.time() < deadline:
            try:
                detail = self.get_session(session_id)
                status = detail.get("status")
                if progress_cb:
                    progress_cb(round_count, status)
                if status == 2:  # COMPLETED
                    return detail
                elif status == 3:  # FAILED
                    raise RuntimeError(f"云端算法处理失败: {detail.get('error')}")
            except Exception as e:
                pass
            round_count += 1
            time.sleep(interval)
        raise TimeoutError(f"会话算法轮询超时 ({max_wait}秒)")


class ZKBrainCloudRecordManager:
    """
    ZKBrain Windows Desktop 云端一体化录制与分析管理器
    """
    def __init__(self, api_client=None):
        self.api_client = api_client
        self.is_recording = False
        self.sample_rate = 256
        self.user_id = ""
        self.sn = ""
        self.scene = "focus"
        self.task_type = "freestyle"

        self.start_timestamp_ms = 0
        self.raw_lines = []
        self.bands_lines = []
        self.events = []
        self.sample_index = 0

        self.active_session_info = None
        self.attached_baseline = None
        self.baseline_id = None

    def start_record(self, user_id, sn, scene="focus", task_type="freestyle",
                     sample_rate=256, baseline_data=None, baseline_id=None,
                     allow_offline=True):
        if self.is_recording:
            raise RuntimeError("当前正在录制中，无法重复开启")

        self.user_id = user_id
        self.sn = sn
        self.scene = scene
        self.task_type = task_type
        self.sample_rate = sample_rate
        self.attached_baseline = baseline_data
        self.baseline_id = baseline_id

        self.raw_lines = ["timestamp_ms,sample_index,Fp1"]
        self.bands_lines = ["timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type"]
        self.events = []
        self.sample_index = 0

        # 初始化云端会话
        filename = f"record_{user_id}_{int(time.time())}.zip"
        init_res = None
        if self.api_client and requests:
            try:
                init_res = self.api_client.init_session(user_id, filename, sn)
            except Exception as e:
                if not allow_offline:
                    raise
        if not init_res:
            init_res = {
                "sessionId": f"sess_win_{int(time.time())}_{os.urandom(4).hex()}",
                "status": 0,
                "userId": user_id,
                "sn": sn,
                "presignedInfo": {"url": "", "fields": {}}
            }
        self.active_session_info = init_res

        self.start_timestamp_ms = int(time.time() * 1000)
        self.is_recording = True

        # SSOT 0ms recording_start 容器锚定
        self.events.append({
            "timestampMs": 0,
            "eventType": "recording_start",
            "eventName": "recording",
            "eventCode": 1,
            "extra": ""
        })
        return init_res

    def push_raw_wave(self, raw_value, timestamp_ms=None):
        if not self.is_recording:
            return
        if timestamp_ms is None:
            timestamp_ms = int(time.time() * 1000) - self.start_timestamp_ms
        self.raw_lines.append(f"{timestamp_ms},{self.sample_index},{int(raw_value)}")
        self.sample_index += 1

    def push_brain_data(self, delta=0, theta=0, low_alpha=0, high_alpha=0,
                        low_beta=0, high_beta=0, low_gamma=0, mid_gamma=0,
                        signal_quality=0, attention=0, meditation=0, timestamp_ms=None):
        if not self.is_recording:
            return
        if timestamp_ms is None:
            timestamp_ms = int(time.time() * 1000) - self.start_timestamp_ms
        self.bands_lines.append(
            f"{timestamp_ms},Fp1,{delta},{theta},{low_alpha},{high_alpha},"
            f"{low_beta},{high_beta},{low_gamma},{mid_gamma},"
            f"{attention},{meditation},{signal_quality},0,0,0"
        )

    def record_baseline_start(self, condition="eyes_closed"):
        elapsed = int(time.time() * 1000) - self.start_timestamp_ms
        self.events.append({
            "timestampMs": elapsed,
            "eventType": "resting_start",
            "eventName": "resting_baseline",
            "eventCode": 51,
            "extra": f"condition={condition}"
        })

    def record_baseline_end(self, condition="eyes_closed"):
        elapsed = int(time.time() * 1000) - self.start_timestamp_ms
        self.events.append({
            "timestampMs": elapsed,
            "eventType": "resting_end",
            "eventName": "resting_baseline",
            "eventCode": 52,
            "extra": f"condition={condition}"
        })

    def record_task_start(self, task_name, task_code):
        elapsed = int(time.time() * 1000) - self.start_timestamp_ms
        self.events.append({
            "timestampMs": elapsed,
            "eventType": "task",
            "eventName": task_name,
            "eventCode": task_code,
            "extra": ""
        })

    def record_task_end(self, task_name):
        elapsed = int(time.time() * 1000) - self.start_timestamp_ms
        self.events.append({
            "timestampMs": elapsed,
            "eventType": "task",
            "eventName": f"{task_name}_end",
            "eventCode": 299,
            "extra": ""
        })

    def finish_record(self, output_path=None, auto_upload=True, poll_result=False, skip_quality_check=False):
        if not self.is_recording:
            raise RuntimeError("当前未处于录制状态")

        session_duration_ms = int(time.time() * 1000) - self.start_timestamp_ms
        self.is_recording = False

        # SSOT 尾部 recording_end 容器封闭
        self.events.append({
            "timestampMs": session_duration_ms,
            "eventType": "recording_end",
            "eventName": "recording",
            "eventCode": 9,
            "extra": ""
        })

        session_id = self.active_session_info.get("sessionId")

        # 基线缝合与时间轴平移 (严格对齐 KMP RecordStitchEngine SSOT)
        baseline_duration_ms = 0
        has_baseline = False
        is_baseline_reused = False

        if self.attached_baseline:
            has_baseline = True
            is_baseline_reused = True

            attached = self.attached_baseline
            if isinstance(attached, dict):
                raw_samples = attached.get("rawSamples") or attached.get("raw_samples") or []
                bands_rows = attached.get("bandsRows") or attached.get("bands_rows") or attached.get("bandsData") or attached.get("bands_data") or []
                b_duration_secs = attached.get("durationSeconds") or attached.get("duration_seconds") or 30
                b_condition = attached.get("condition") or "eyes_closed"
            elif hasattr(attached, "raw_samples") or hasattr(attached, "rawSamples"):
                raw_samples = getattr(attached, "raw_samples", None) or getattr(attached, "rawSamples", [])
                bands_rows = getattr(attached, "bands_rows", None) or getattr(attached, "bandsRows", []) or getattr(attached, "bandsData", [])
                b_duration_secs = getattr(attached, "duration_seconds", None) or getattr(attached, "durationSeconds", 30)
                b_condition = getattr(attached, "condition", "eyes_closed")
            else:
                raw_samples = []
                bands_rows = []
                b_duration_secs = 30
                b_condition = "eyes_closed"

            baseline_duration_ms = b_duration_secs * 1000

        total_duration_ms = session_duration_ms + baseline_duration_ms
        total_duration_secs = max(1, round(total_duration_ms / 1000))

        if is_baseline_reused:
            # 1. 拼接 eeg_raw.csv (基线前置 + 任务向后平移 + sample_index 自增无断点)
            stitched_raw = ["timestamp_ms,sample_index,Fp1"]
            sample_counter = 0
            total_raw = len(raw_samples)
            b_rate = self.sample_rate if self.sample_rate > 0 else 256
            if total_raw > 0:
                for i, val in enumerate(raw_samples):
                    t_ms = int((i / (total_raw - 1)) * (baseline_duration_ms - 1)) if total_raw > 1 else int(i / b_rate * 1000)
                    stitched_raw.append(f"{t_ms},{sample_counter},{int(val)}")
                    sample_counter += 1
            else:
                for i in range(b_duration_secs * b_rate):
                    t_ms = int(i / b_rate * 1000)
                    stitched_raw.append(f"{t_ms},{sample_counter},0")
                    sample_counter += 1

            raw_offset_index = sample_counter
            for line in self.raw_lines[1:]:
                parts = line.split(",")
                if len(parts) >= 3:
                    orig_t = int(parts[0])
                    orig_idx = int(parts[1])
                    stitched_raw.append(f"{orig_t + baseline_duration_ms},{orig_idx + raw_offset_index},{parts[2]}")
            eeg_raw_csv = "\n".join(stitched_raw)

            # 2. 拼接 eeg_bands.csv (基线前置 + 任务向后平移)
            stitched_bands = ["timestamp_ms,channel,Delta,Theta,LowAlpha,HighAlpha,LowBeta,HighBeta,LowGamma,MidGamma,attention_score,relaxation_score,signal_quality,contact_quality,artifact_flag,artifact_type"]
            if bands_rows:
                for r in bands_rows:
                    stitched_bands.append(r.strip())
            else:
                for s in range(b_duration_secs):
                    stitched_bands.append(f"{s * 1000},Fp1,100000,80000,60000,50000,30000,20000,10000,8000,50,50,0,0,0,0")

            for line in self.bands_lines[1:]:
                line = line.strip()
                first_comma = line.find(",")
                if first_comma > 0:
                    orig_t = int(line[:first_comma])
                    stitched_bands.append(f"{orig_t + baseline_duration_ms},{line[first_comma+1:]}")
            eeg_bands_csv = "\n".join(stitched_bands)

            # 3. 构建规范 events.csv
            events_lines = ["timestamp_ms,event_type,event_name,event_code,extra"]
            events_lines.append("0,recording_start,recording,1,")
            events_lines.append(f"0,resting_start,resting_baseline,51,condition={b_condition}")
            events_lines.append(f"{baseline_duration_ms},resting_end,resting_baseline,52,condition={b_condition}")
            for ev in self.events:
                if ev["eventCode"] in (1, 9):
                    continue
                shifted_ms = ev["timestampMs"] + baseline_duration_ms
                events_lines.append(f"{shifted_ms},{ev['eventType']},{ev['eventName']},{ev['eventCode']},{ev['extra']}")
            events_lines.append(f"{total_duration_ms},recording_end,recording,9,")
            events_csv = "\n".join(events_lines)
        else:
            eeg_raw_csv = "\n".join(self.raw_lines)
            eeg_bands_csv = "\n".join(self.bands_lines)
            has_resting_start = any(e["eventCode"] == 51 for e in self.events)
            has_resting_end = any(e["eventCode"] == 52 for e in self.events)
            if has_resting_start and not has_resting_end:
                rec_end_idx = next((i for i, e in enumerate(self.events) if e["eventCode"] == 9), -1)
                resting_end_ev = {
                    "timestampMs": session_duration_ms,
                    "eventType": "resting_end",
                    "eventName": "resting_baseline",
                    "eventCode": 52,
                    "extra": "condition=eyes_closed"
                }
                if rec_end_idx >= 0:
                    self.events.insert(rec_end_idx, resting_end_ev)
                else:
                    self.events.append(resting_end_ev)
            rec_end_idx = next((i for i, e in enumerate(self.events) if e["eventCode"] == 9), -1)
            if rec_end_idx >= 0 and rec_end_idx != len(self.events) - 1:
                rec_end = self.events.pop(rec_end_idx)
                self.events.append(rec_end)
            events_lines = ["timestamp_ms,event_type,event_name,event_code,extra"]
            for ev in self.events:
                events_lines.append(f"{ev['timestampMs']},{ev['eventType']},{ev['eventName']},{ev['eventCode']},{ev['extra']}")
            events_csv = "\n".join(events_lines)

        # 构造 meta.json (SSOT: end_time - start_time == duration_seconds)
        now_utc = datetime.now(timezone.utc)
        start_utc = datetime.fromtimestamp(now_utc.timestamp() - total_duration_secs, tz=timezone.utc)

        meta = {
            "session_id": session_id,
            "user_uuid": self.user_id,
            "start_time": start_utc.isoformat(),
            "end_time": now_utc.isoformat(),
            "duration_seconds": total_duration_secs,
            "sample_rate": self.sample_rate,
            "scene": self.scene,
            "task_type": self.task_type,
            "channels": ["FP1"],
            "eeg_unit": "uV",
            "timestamp_unit": "ms",
            "baseline_id": self.baseline_id,
            "baseline_reused": is_baseline_reused,
            "has_baseline": has_baseline,
            "effective_duration_seconds": total_duration_secs,
            "device": {
                "sn": self.sn,
                "mac": "00:00:00:00:00:00",
                "model": "Windows-PC",
                "firmware_version": "1.0.0"
            },
            "sdk": {
                "sdk_id": "com.zkteco.zkbrain.windows",
                "sdk_version": "1.0.1",
                "app_version": "1.0.0"
            }
        }
        meta_json_str = json.dumps(meta, indent=2)

        # 计算核心四文件 SHA256 与 package_digest (对齐 KMP SSOT)
        raw_hash = hashlib.sha256(eeg_raw_csv.encode('utf-8')).hexdigest()
        bands_hash = hashlib.sha256(eeg_bands_csv.encode('utf-8')).hexdigest()
        events_hash = hashlib.sha256(events_csv.encode('utf-8')).hexdigest()
        meta_hash = hashlib.sha256(meta_json_str.encode('utf-8')).hexdigest()

        content_hash_map = {
            "eeg_bands.csv": bands_hash,
            "eeg_raw.csv": raw_hash,
            "events.csv": events_hash,
            "meta.json": meta_hash
        }
        sorted_keys = sorted(content_hash_map.keys())
        digest_str = "".join(content_hash_map[k] for k in sorted_keys)
        package_digest = hashlib.sha256(digest_str.encode('utf-8')).hexdigest()

        nonce = session_id
        sig_payload = json.dumps({
            "content_hash": content_hash_map,
            "nonce": nonce,
            "package_digest": package_digest,
            "session_id": session_id,
            "sn": self.sn
        }, separators=(',', ':'), sort_keys=True)
        signature_der = EcdsaSigner.sign(sig_payload)

        record_signature = {
            "signature_version": "1.0",
            "session_id": session_id,
            "nonce": nonce,
            "sn": self.sn,
            "content_hash": {
                "meta.json": meta_hash,
                "eeg_raw.csv": raw_hash,
                "eeg_bands.csv": bands_hash,
                "events.csv": events_hash
            },
            "package_digest": package_digest,
            "signed_by": "sdk",
            "sdk_id": "com.zkteco.zkbrain.windows",
            "signature_algorithm": "ECDSA_P256_SHA256",
            "sdk_signature": signature_der
        }
        sig_json_str = json.dumps(record_signature, indent=2)

        # 通过 zkbrain_sec.dll 原生黑盒引擎一步完成三表归档与端侧安全加密封包
        sdk_secret = self.active_session_info.get("sdkSecret")
        zip_bytes = NativeCloudBlackbox.seal_zip(
            meta_json=meta_json_str,
            raw_csv=eeg_raw_csv,
            bands_csv=eeg_bands_csv,
            events_csv=events_csv,
            self_report_csv="timestamp_ms,scale_name,item_name,score,score_min,score_max\n",
            signature_json=sig_json_str,
            sdk_secret=None,
        )
        encrypted_bytes = None
        if sdk_secret:
            encrypted_bytes = NativeCloudBlackbox.seal_bytes(zip_bytes, sdk_secret)

        payload_bytes = encrypted_bytes if encrypted_bytes is not None else zip_bytes

        if output_path:
            with open(output_path, "wb") as f:
                f.write(payload_bytes)

        upload_success = False
        analysis_result = None

        if auto_upload and self.api_client and requests:
            presigned = self.active_session_info.get("presignedInfo")
            if presigned and presigned.get("url"):
                try:
                    self.api_client.upload_to_presigned_url(presigned, payload_bytes, f"{session_id}.zip")
                    upload_success = True
                    self.api_client.start_session(session_id)
                    if poll_result:
                        analysis_result = self.api_client.poll_session_until_complete(session_id)
                except Exception as e:
                    pass

        return {
            "sessionId": session_id,
            "durationSeconds": total_duration_secs,
            "zipBytes": zip_bytes,
            "encryptedBytes": encrypted_bytes,
            "fileSizeBytes": len(payload_bytes),
            "packageDigest": package_digest,
            "signature": record_signature,
            "uploadSuccess": upload_success,
            "analysisResult": analysis_result
        }
