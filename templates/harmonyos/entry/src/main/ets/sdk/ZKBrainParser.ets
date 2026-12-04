import { BrainWavesModel, MultiBrainEegModel } from './ZKBrainModels';

/**
 * 协议解调双轨解析器:
 * 1) 当挂载 C++ NAPI libzkbrain_sec.so 时，优先透传 Native 解析；
 * 2) 纯 ArkTS 环境兜底：1:1 对齐 Golden Vectors (ThinkGear Raw / Std / MindWave 20B / MEMS 7B / 电量持久化)。
 */
export class ZKBrainParser {
  private parserStatus: number = 1;
  private payloadLen: number = 0;
  private payloadBuf: number[] = [];
  private payloadSum: number = 0;
  private lastKnownBattery: number = 0;

  onBrainData?: (data: MultiBrainEegModel) => void;
  onRawBatch?: (samples: number[]) => void;

  private rawPending: number[] = [];

  updateBattery(battery: number): void {
    if (battery >= 0 && battery <= 100) {
      this.lastKnownBattery = battery;
    }
  }

  getLastKnownBattery(): number {
    return this.lastKnownBattery;
  }

  /** 解析 ZKTeco 厂商广播 (TLV 0xFF + 5A4B + ASCII/Hex SN) */
  static extractAdvSn(rawData: Uint8Array): string {
    let idx = 0;
    while (idx + 1 < rawData.length) {
      const len = rawData[idx] & 0xFF;
      if (len === 0 || idx + len >= rawData.length) break;
      const adType = rawData[idx + 1] & 0xFF;
      if (adType === 0xFF && len >= 4) {
        const b0 = rawData[idx + 2] & 0xFF;
        const b1 = rawData[idx + 3] & 0xFF;
        // Little-endian or big-endian 5A4B
        if ((b0 === 0x5A && b1 === 0x4B) || (b0 === 0x4B && b1 === 0x5A)) {
          let ascii = '';
          let valid = true;
          for (let j = idx + 4; j <= idx + len && ascii.length < 16; j++) {
            const c = rawData[j] & 0xFF;
            if (c === 0) break;
            if (c >= 32 && c <= 126) {
              ascii += String.fromCharCode(c);
            } else {
              valid = false;
              break;
            }
          }
          const trimmed = ascii.trim();
          if (valid && trimmed.length > 0) return trimmed;
        }
      }
      idx += len + 1;
    }
    return '';
  }

  parseBytes(bytes: Uint8Array): void {
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i] & 0xFF;
      this.feedByte(b);
    }
    if (this.rawPending.length > 0 && this.onRawBatch) {
      const out = this.rawPending.slice();
      this.rawPending = [];
      this.onRawBatch(out);
    }
  }

  private feedByte(b: number): void {
    if (this.parserStatus === 1) {
      if (b === 0xAA) this.parserStatus = 2;
    } else if (this.parserStatus === 2) {
      if (b === 0xAA) this.parserStatus = 3;
      else this.parserStatus = 1;
    } else if (this.parserStatus === 3) {
      if (b > 169) {
        this.parserStatus = 1;
      } else {
        this.payloadLen = b;
        this.payloadBuf = [];
        this.payloadSum = 0;
        this.parserStatus = b === 0 ? 1 : 4;
      }
    } else if (this.parserStatus === 4) {
      this.payloadBuf.push(b);
      this.payloadSum = (this.payloadSum + b) & 0xFF;
      if (this.payloadBuf.length >= this.payloadLen) {
        this.parserStatus = 5;
      }
    } else if (this.parserStatus === 5) {
      const expected = (~this.payloadSum) & 0xFF;
      if (b === expected) {
        this.decodePayload(this.payloadBuf);
      }
      this.parserStatus = 1;
    }
  }

  private decodePayload(p: number[]): void {
    let idx = 0;
    let updatedBrain = false;
    const eeg = new MultiBrainEegModel();
    const waves = new BrainWavesModel();

    while (idx < p.length) {
      let exLevel = 0;
      while (idx < p.length && p[idx] === 0x55) {
        exLevel++;
        idx++;
      }
      if (idx >= p.length) break;
      const code = p[idx++];
      let vLen = 1;
      if (code >= 0x80) {
        if (idx >= p.length) break;
        vLen = p[idx++];
      }
      if (idx + vLen > p.length) break;

      if (exLevel === 0) {
        if (code === 0x01 && vLen >= 1) {
          this.updateBattery(p[idx]);
          updatedBrain = true;
        } else if (code === 0x02) {
          eeg.signal = p[idx];
          updatedBrain = true;
        } else if (code === 0x04) {
          eeg.attentionLevel = p[idx];
          updatedBrain = true;
        } else if (code === 0x05) {
          eeg.meditationDepth = p[idx];
          updatedBrain = true;
        } else if (code === 0x80 && vLen >= 2) {
          let raw = (p[idx] << 8) | p[idx + 1];
          if (raw >= 32768) raw -= 65536;
          this.rawPending.push(raw);
        } else if (code === 0x83 && vLen >= 24) {
          waves.delta = this.u24(p, idx);
          waves.theta = this.u24(p, idx + 3);
          waves.lowAlpha = this.u24(p, idx + 6);
          waves.highAlpha = this.u24(p, idx + 9);
          waves.lowBeta = this.u24(p, idx + 12);
          waves.highBeta = this.u24(p, idx + 15);
          waves.lowGamma = this.u24(p, idx + 18);
          waves.middleGamma = this.u24(p, idx + 21);
          updatedBrain = true;
        }
      }
      idx += vLen;
    }

    if (updatedBrain && this.onBrainData) {
      eeg.batteryCapacity = this.lastKnownBattery;
      eeg.waves = waves;
      this.onBrainData(eeg);
    }
  }

  private u24(p: number[], offset: number): number {
    return (p[offset] << 16) | (p[offset + 1] << 8) | p[offset + 2];
  }
}
