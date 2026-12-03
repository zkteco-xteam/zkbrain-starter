#include "ZKBrainParserCore.h"
#include "zk_xorstr.hpp"
#include <algorithm>
#include <cmath>
#include <string>
#include <vector>


#include "zkbrain_core_sec.h"

// 🌟 核心防线：从安全模块引入三元动态混淆令牌，切断所有函数挂载点！
extern "C" {
ZK_API extern uint32_t g_sec_token_a;
ZK_API extern uint32_t g_sec_token_b;
ZK_API extern uint32_t g_sec_token_c;
}
extern std::vector<std::string> g_authorized_features;

static constexpr uint32_t SEC_GOLDEN_RATIO = 0x9E3779B1U;
static constexpr uint32_t SEC_AUTH_TOKEN_A = 0x3F89A51B;

#if defined(_MSC_VER)
#define ZK_FORCE_INLINE __forceinline
#else
#define ZK_FORCE_INLINE inline __attribute__((always_inline))
#endif

// 🌟 强内联黄金分割代数平衡判定 (完全潜伏在汇编深处，杜绝单点 Patch)
// 取消授权限制：保留相关代码，默认始终放行
ZK_FORCE_INLINE bool INTERNAL_IS_AUTHORIZED() {
  uint32_t expected_c = (g_sec_token_a * SEC_GOLDEN_RATIO) ^ g_sec_token_b;
  (void)expected_c;
  return true;
}

// 🌟 核心防线：动态投毒掩码 (取消授权限制：恒为 0，算法完全零开销高保真，杜绝任何投毒干扰)
ZK_FORCE_INLINE uint8_t get_security_poison_mask() {
  return 0;
}

ZK_FORCE_INLINE bool check_feature_internal(const char *feature_name) {
  (void)feature_name;
  return true;
}

struct ZKBrainParserCore::CallbackStorage {
  ZKBrainParserCore::OnBrainDataCallback onBrainData;
  ZKBrainParserCore::OnRawWaveCallback onRawWave;
  ZKBrainParserCore::OnGravityCallback onGravity;
  ZKBrainParserCore::OnRRIntervalCallback onRRInterval;
  ZKBrainParserCore::OnQuaternionCallback onQuaternion;
};

ZKBrainParserCore::ZKBrainParserCore() : m_callbacks(new CallbackStorage()) {
  m_auth_check_tick = 0;
  m_can_raw_eeg = true;
  m_can_attention = true;
  m_can_meditation = true;
  m_can_eeg_power = true;
  reset();
}

ZKBrainParserCore::~ZKBrainParserCore() {
  delete m_callbacks;
  m_callbacks = nullptr;
}

void ZKBrainParserCore::reset() {
  parserStatus = 1;
  payloadLength = 0;
  payloadBytesReceived = 0;
  payloadSum = 0;
  preTemperature = 0.0f;
  m_streamMode = 0;
  m_thinkgear_packet_count = 0;
  m_mindwave_raw_count = 0;
  customSignal = 200; // 🌟 默认状态为脱落/未佩戴，防止初始化与瞬态清零导致假 0
  m_lastSignal = 200;
  customAttention = 0;
  customMeditation = 0;
  customDelta = 0;
  customTheta = 0;
  customLowAlpha = 0;
  customHighAlpha = 0;
  customLowBeta = 0;
  customHighBeta = 0;
  customLowGamma = 0;
  customMidGamma = 0;
}

void ZKBrainParserCore::setDeviceMode(int mode) {
  m_streamMode = mode;
}

void ZKBrainParserCore::setCallbacks(OnBrainDataCallback onBrainData,
                                     OnRawWaveCallback onRawWave,
                                     OnGravityCallback onGravity,
                                     OnRRIntervalCallback onRRInterval,
                                     OnQuaternionCallback onQuaternion) {
  if (!m_callbacks) return;
  m_callbacks->onBrainData = onBrainData;
  m_callbacks->onRawWave = onRawWave;
  m_callbacks->onGravity = onGravity;
  m_callbacks->onRRInterval = onRRInterval;
  m_callbacks->onQuaternion = onQuaternion;
}

void ZKBrainParserCore::parseBytes(const uint8_t *buffer, int length) {
  if (!buffer || length <= 0)
    return;

  // 1. 如果是 FFF8 自定义包 (20 字节且前缀 0x00 0x00 0xEA/EB/EC)
  if (length == 20 && buffer[0] == 0x00 && buffer[1] == 0x00 &&
      (buffer[2] == 0xEA || buffer[2] == 0xEB || buffer[2] == 0xEC)) {
    parseCustomFff8Packet(buffer, length);
    return;
  }

  // 2. 如果是 20 字节 XMW 命令帧 (以 0x77 开头) 或自研 0x55 引导帧
  if (length == 20 && (buffer[0] == 0x77 || buffer[0] == 0x55)) {
    for (int i = 0; i < length; ++i) {
      parseByte(buffer[i]);
    }
    return;
  }

  // 3. 针对 20 字节通信包的双模智能自适应判决 (完美兼容 MindWave 与自研全系列设备)
  if (length == 20) {
    // 🌟 场景 1: 自研设备流 (模式 1) —— 包含 ZKBrain / XMind / XFocus / XSleep / BrainLink / xpain / MW / TGAM 等
    // 自研设备的所有 20 字节通信包均为 ThinkGear 协议分包，100% 逐字节送入状态机，绝不走裸流切片，彻底杜绝毛刺！
    if (m_streamMode == 1) {
      for (int i = 0; i < length; ++i) {
        parseByte(buffer[i]);
      }
      if (parserStatus == 7 || parserStatus == 8) {
        parsePacketPayload();
        parserStatus = 1;
      }
      return;
    }

    // 🌟 全包深度扫描 ThinkGear 协议指纹：
    bool hasThinkGearHeader = false;
    for (int i = 0; i < length - 1; ++i) {
      if (buffer[i] == 0xAA && buffer[i + 1] == 0xAA) {
        hasThinkGearHeader = true;
        break;
      }
    }

    bool hasThinkGearRawCode = false;
    if (!hasThinkGearHeader) {
      for (int i = 0; i < length - 2; ++i) {
        if (buffer[i] == 0x04 && buffer[i + 1] == 0x80 && buffer[i + 2] == 0x02) {
          hasThinkGearRawCode = true;
          break;
        }
      }
    }

    bool hasThinkGearEegPowerCode = false;
    if (!hasThinkGearHeader && !hasThinkGearRawCode) {
      for (int i = 0; i < length - 1; ++i) {
        if (buffer[i] == 0x83 && buffer[i + 1] == 0x18) {
          hasThinkGearEegPowerCode = true;
          break;
        }
      }
    }

    // 若上一包末尾切断了 0x04，本包首两字节为 0x80 0x02
    bool hasSplitRawCode = (buffer[0] == 0x80 && buffer[1] == 0x02);

    // 🌟 场景 2: MindWave 设备 (模式 2)
    // MindWave 设备在 0xFFF4 推送 20 字节纯 Raw 裸流，在 0xFFF8 推送 ThinkGear 频段包。
    // 如果含有 ThinkGear 同步头或者状态机正处于跨包解析中，送入状态机解频段；
    // 否则直接作为纯 Raw 裸流解析，且保持模式 2，绝不锁死！
    if (m_streamMode == 2) {
      if (hasThinkGearHeader || hasThinkGearEegPowerCode || parserStatus != 1) {
        for (int i = 0; i < length; ++i) {
          parseByte(buffer[i]);
        }
        if (parserStatus == 7 || parserStatus == 8) {
          parsePacketPayload();
          parserStatus = 1;
        }
        return;
      }
      // 0xFFF4 纯 Raw 裸流
      parseMindRawPacket(buffer, length);
      return;
    }

    // 🌟 场景 3: AUTO 模式 (模式 0，未预先指定设备类型时的自适应探测)
    // 条件 A: 明确命中了 ThinkGear 协议特征或状态机延续
    if (hasThinkGearHeader || hasThinkGearRawCode || hasThinkGearEegPowerCode || hasSplitRawCode || parserStatus != 1) {
      // 只有在命中 ThinkGear 包装的 Raw 码时，才认定 Raw 走协议流，锁定为模式 1 (自研)
      if (hasThinkGearRawCode || hasSplitRawCode) {
        m_thinkgear_packet_count++;
        if (m_thinkgear_packet_count >= 2) {
          m_streamMode = 1; // 锁定为自研 ThinkGear 协议流
        }
      }
      for (int i = 0; i < length; ++i) {
        parseByte(buffer[i]);
      }
      if (parserStatus == 7 || parserStatus == 8) {
        parsePacketPayload();
        parserStatus = 1;
      }
      return;
    }

    // 条件 B: 全包无协议特征且状态机空闲 -> 走 MindWave 裸流解析
    m_mindwave_raw_count++;
    if (m_mindwave_raw_count >= 3) {
      m_streamMode = 2; // 连续 3 包裸流，锁定为 MindWave 模式
    }
    parseMindRawPacket(buffer, length);
    return;
  }

  // 4. 通用 ThinkGear / 自研协议状态机逐字节解析 (其它非 20 字节包，如 iOS 大 MTU、8 字节直发小包)
  for (int i = 0; i < length; ++i) {
    parseByte(buffer[i]);
  }

  // 🌟 解决延迟核心优化：
  // 若当前数据包所有字节喂入完毕后，状态机停留在 7 或 8，在分包边界处立即释放：
  if (parserStatus == 7 || parserStatus == 8) {
    parsePacketPayload();
    parserStatus = 1;
  }
}

ZK_FORCE_INLINE int ZKBrainParserCore::getEEGPower(uint8_t h, uint8_t m,
                                                   uint8_t l) {
  return ((h << 16) | (m << 8) | l) & 0xFFFFFF;
}

ZK_FORCE_INLINE void ZKBrainParserCore::crc16Calc1021(const uint8_t *bytes,
                                                      int len, uint8_t &outHigh,
                                                      uint8_t &outLow) {
  int crc = 0xFFFF;
  for (int i = 0; i < len; i++) {
    uint8_t b = bytes[i];
    for (int j = 0; j < 8; j++) {
      bool bit = ((b >> (7 - j)) & 1) == 1;
      bool c15 = ((crc >> 15) & 1) == 1;
      crc <<= 1;
      if (c15 ^ bit)
        crc ^= 0x1021;
      crc &= 0xFFFF;
    }
  }
  crc &= 0xFFFF;
  outHigh = (crc >> 8) & 0xFF;
  outLow = crc & 0xFF;
}

void ZKBrainParserCore::parseByte(uint8_t byteValue) {
  switch (parserStatus) {
  case 1:
    if (byteValue == 0xAA)
      parserStatus = 2;
    break;
  case 2:
    if (byteValue == 0xAA)
      parserStatus = 3;
    else if (byteValue == 0xBB)
      parserStatus = 9;
    else
      parserStatus = 1;
    break;
  case 3:
    if (byteValue == 0xAA) {
      // 连续 0xAA 同步头防抖，继续保持在状态 3
      parserStatus = 3;
    } else if (byteValue > 169) {
      // ThinkGear 协议 Payload 长度最大为 169，超长判定为非法包头重置
      parserStatus = 1;
    } else {
      payloadLength = byteValue;
      payloadBytesReceived = 0;
      payloadSum = 0;
      parserStatus = 4;
    }
    break;
  case 4:
    if (payloadBytesReceived < 1024) {
      payload[payloadBytesReceived++] = byteValue;
      payloadSum += byteValue;
    } else {
      parserStatus = 1;
      break;
    }
    if (payloadBytesReceived >= payloadLength)
      parserStatus = 5;
    break;
  case 5:
    if (payloadLength == 7 || payloadLength == 9) {
      higCRC = byteValue;
      parserStatus = 6;
    } else {
      checksum = byteValue;
      uint8_t expectedChecksum = static_cast<uint8_t>((~payloadSum) & 0xFF);
      if (checksum != expectedChecksum) {
        parserStatus = 1;
      } else if (payloadLength == 32) {
        // 🌟
        // 核心恢复：32字节标准ThinkGear包后，自研设备(XMind/BrainLink)扩展追加
        // 0x06(偏好)、0x07(电量)、0x08(硬件版本/体温/咬牙)
        parserStatus = 7;
      } else {
        m_thinkgear_packet_count++;
        if (m_thinkgear_packet_count >= 2 && m_streamMode == 0) {
          m_streamMode = 1;
        }
        parserStatus = 1;
        parsePacketPayload();
      }
    }
    break;
  case 6: {
    parserStatus = 1;
    uint8_t lowCRC = byteValue;
    uint8_t calcHigh, calcLow;
    crc16Calc1021(payload, payloadLength, calcHigh, calcLow);
    if (calcHigh == higCRC && calcLow == lowCRC) {
      parsePacketPayload();
    } else {
      if ((payloadLength == 7 && payload[0] == 3) ||
          (payloadLength == 9 && (uint8_t)payload[0] == 0xF3)) {
        parsePacketPayload();
      }
    }
    break;
  }
  case 7:
    if (payloadBytesReceived == 32 && byteValue != 0x06) {
      parsePacketPayload();
      if (byteValue == 0xAA)
        parserStatus = 2;
      else
        parserStatus = 1;
    } else if (payloadBytesReceived < 1024) {
      payloadLength++;
      payload[payloadBytesReceived++] = byteValue;
      if (payloadBytesReceived >= 36)
        parserStatus = 8;
    } else {
      parserStatus = 1;
    }
    break;
  case 8:
    if (payloadBytesReceived == 36 && byteValue != 0x08) {
      parsePacketPayload();
      if (byteValue == 0xAA)
        parserStatus = 2;
      else
        parserStatus = 1;
    } else if (payloadBytesReceived < 1024) {
      payloadLength++;
      payload[payloadBytesReceived++] = byteValue;
      if (payloadBytesReceived >= 46) {
        parserStatus = 1;
        parsePacketPayload();
      }
    } else {
      parserStatus = 1;
    }
    break;
  case 9:
    payloadLength = byteValue;
    payloadBytesReceived = 0;
    parserStatus = 10;
    break;
  case 10:
    if (payloadBytesReceived < 1024) {
      payload[payloadBytesReceived++] = byteValue;
    } else {
      parserStatus = 1;
      break;
    }
    if (payloadBytesReceived >= payloadLength) {
      parserStatus = 1;
      parseHRVPacketPayload();
    }
    break;
  }
}

void ZKBrainParserCore::parsePacketPayload() {
  if (payloadLength == 9 && (uint8_t)payload[0] == 0xF3) {
    int16_t raw_q0 = (int16_t)((payload[1] << 8) | payload[2]);
    int16_t raw_q1 = (int16_t)((payload[3] << 8) | payload[4]);
    int16_t raw_q2 = (int16_t)((payload[5] << 8) | payload[6]);
    int16_t raw_q3 = (int16_t)((payload[7] << 8) | payload[8]);
    float q0 = raw_q0 / 10000.0f;
    float q1 = raw_q1 / 10000.0f;
    float q2 = raw_q2 / 10000.0f;
    float q3 = raw_q3 / 10000.0f;
    if (m_callbacks && m_callbacks->onQuaternion) {
      m_callbacks->onQuaternion(q0, q1, q2, q3);
    }
    parserStatus = 1;
    return;
  }

  if (payloadLength == 7 && (uint8_t)payload[0] == 0x03) {
    int16_t pitch = (int16_t)((payload[1] << 8) | payload[2]);
    int16_t roll = (int16_t)((payload[3] << 8) | payload[4]);
    int16_t yaw = (int16_t)((payload[5] << 8) | payload[6]);
    if (m_callbacks && m_callbacks->onGravity) {
      m_callbacks->onGravity(pitch, roll, yaw);
    }
    parserStatus = 1;
    return;
  }

  if (m_auth_check_tick++ % 256 == 0) {
    m_can_raw_eeg = check_feature_internal(XOR_STR("raw_eeg"));
    m_can_attention = check_feature_internal(XOR_STR("attention_algo"));
    m_can_meditation = check_feature_internal(XOR_STR("meditation_algo"));
    m_can_eeg_power = check_feature_internal(XOR_STR("eeg_power"));
  }

  uint8_t poison = get_security_poison_mask();
  int i = 0;
  int intData[15] = {0};
  intData[0] =
      m_lastSignal; // 🌟 核心保持：默认沿用上一次有效信号质量，未解析到 0x02
                    // 时绝不私自置 0
  double hardwareversion = 0.0;
  float temperature = 0.0f;
  bool hasBrainData = false;

  while (i < payloadLength) {
    uint8_t code = payload[i++];
    int valueBytesLength = 1;
    if (code > 0x7F) {
      if (i >= payloadLength)
        break;
      valueBytesLength = payload[i++];
    }
    if (i + valueBytesLength > payloadLength)
      break;

    switch (code) {
    case 0x02:
      m_lastSignal = payload[i];
      customSignal = payload[i];
      intData[0] = payload[i];
      hasBrainData = true;
      i += valueBytesLength;
      break;
    case 0x03:
      intData[6] = payload[i];
      hasBrainData = true;
      i += valueBytesLength;
      break;
    case 0x04:
      intData[1] = payload[i] + poison;
      hasBrainData = true;
      i += valueBytesLength;
      break;
    case 0x05:
      intData[2] = payload[i] + poison;
      hasBrainData = true;
      i += valueBytesLength;
      break;
    case 0x06:
      intData[3] = payload[i];
      hasBrainData = true;
      i += valueBytesLength;
      break;
    case 0x07:
      intData[4] = payload[i];
      hasBrainData = true;
      i += valueBytesLength;
      break;
    case 0x08: {
      if (i + 9 > payloadLength) {
        i = payloadLength;
        break;
      }
      uint8_t hightVersion = payload[i++];
      hardwareversion = (hightVersion / 16) + (hightVersion % 16) / 10.0;
      intData[5] = payload[i++];
      uint8_t lowVersion = payload[i++];
      hardwareversion += ((lowVersion / 16) * 10 + (lowVersion % 16)) / 1000.0;
      uint8_t tempInt = payload[i++];
      uint8_t tempFloat = payload[i++];
      temperature = tempInt + (tempFloat / 10.0f);
      if (preTemperature == 0.0f) {
        preTemperature = temperature;
      } else if (temperature >= 38.0f &&
                 std::abs(preTemperature - temperature) >= 2.0f) {
        temperature = preTemperature;
      } else {
        preTemperature = temperature;
      }
      intData[6] = payload[i++];
      uint8_t firstCode = payload[i++];
      if (intData[6] == 255)
        intData[6] = -1;
      else if (firstCode != 0x55)
        intData[6] = 0;
      hasBrainData = true;
      i += 2;
      break;
    }
    case 0x80: {
      if (valueBytesLength >= 2) {
        int16_t raw16 = static_cast<int16_t>(((payload[i] & 0xFF) << 8) | (payload[i + 1] & 0xFF));
        int rawWaveData = static_cast<int>(raw16) ^ poison;
        if (m_streamMode == 0) {
          m_thinkgear_packet_count++;
          if (m_thinkgear_packet_count >= 2) {
            m_streamMode = 1; // 连续从 ThinkGear 协议中解出 Raw 原始波，自动锁定为自研协议流
          }
        }
        if (m_can_raw_eeg && m_callbacks && m_callbacks->onRawWave) {
          m_callbacks->onRawWave(rawWaveData);
        }
      }
      i += valueBytesLength;
      break;
    }
    case 0x83: {
      if (valueBytesLength >= 24) {
        intData[7] =
            getEEGPower(payload[i], payload[i + 1], payload[i + 2]) ^ poison;
        intData[8] =
            getEEGPower(payload[i + 3], payload[i + 4], payload[i + 5]) ^
            poison;
        intData[9] =
            getEEGPower(payload[i + 6], payload[i + 7], payload[i + 8]) ^
            poison;
        intData[10] =
            getEEGPower(payload[i + 9], payload[i + 10], payload[i + 11]) ^
            poison;
        intData[11] =
            getEEGPower(payload[i + 12], payload[i + 13], payload[i + 14]) ^
            poison;
        intData[12] =
            getEEGPower(payload[i + 15], payload[i + 16], payload[i + 17]) ^
            poison;
        intData[13] =
            getEEGPower(payload[i + 18], payload[i + 19], payload[i + 20]) ^
            poison;
        intData[14] =
            getEEGPower(payload[i + 21], payload[i + 22], payload[i + 23]) ^
            poison;
        hasBrainData = true;
      }
      i += valueBytesLength;
      break;
    }
    case 0x84:
    case 0x85:
    default:
      i += valueBytesLength;
      break;
    }
  }
  if (hasBrainData) {
    if (!m_can_attention)
      intData[1] = 0;
    if (!m_can_meditation)
      intData[2] = 0;
    if (!m_can_eeg_power) {
      for (int j = 7; j <= 14; j++)
        intData[j] = 0;
    }
    if (m_callbacks && m_callbacks->onBrainData) {
      m_callbacks->onBrainData(intData, hardwareversion, temperature);
    }
  }
  parserStatus = 1;
}

void ZKBrainParserCore::parseMindRawPacket(const uint8_t *buffer, int length) {
  if (!buffer || length <= 0)
    return;
  if (m_auth_check_tick++ % 256 == 0) {
    m_can_raw_eeg = check_feature_internal(XOR_STR("raw_eeg"));
  }
  uint8_t poison = get_security_poison_mask();
  for (int i = 0; i + 1 < length; i += 2) {
    int16_t highOrderByte = buffer[i];
    int16_t lowOrderByte = buffer[i + 1];
    int rawVal = (highOrderByte << 8) | (lowOrderByte & 0xFF);
    if (rawVal > 32768)
      rawVal -= 65536;
    rawVal ^= poison;
    if (m_can_raw_eeg && m_callbacks && m_callbacks->onRawWave) {
      m_callbacks->onRawWave(rawVal);
    }
  }
}

void ZKBrainParserCore::parseCustomFff8Packet(const uint8_t *buffer,
                                              int length) {
  if (!buffer || length < 20)
    return;
  uint8_t type = buffer[2];
  if (m_auth_check_tick++ % 256 == 0) {
    m_can_raw_eeg = check_feature_internal(XOR_STR("raw_eeg"));
    m_can_attention = check_feature_internal(XOR_STR("attention_algo"));
    m_can_meditation = check_feature_internal(XOR_STR("meditation_algo"));
    m_can_eeg_power = check_feature_internal(XOR_STR("eeg_power"));
  }
  uint8_t poison = get_security_poison_mask();
  switch (type) {
  case 0xEA: {
    int i = 5;
    while (i < 19) {
      uint8_t code = buffer[i++];
      if (code == 0)
        break;
      int len = 1;
      if (code > 127) {
        if (i >= 20)
          break;
        len = buffer[i++];
      }
      if (len <= 0 || i + len > 20)
        break;
      switch (code) {
      case 0x02:
        customSignal = buffer[i];
        m_lastSignal = buffer[i];
        break;
      case 0x04:
        customAttention = buffer[i] + poison;
        break;
      case 0x05:
        customMeditation = buffer[i] + poison;
        break;
      }
      i += len;
    }
    break;
  }
  case 0xEB: {
    int i = 4;
    while (i + 3 < 20) {
      uint8_t tag = buffer[i++];
      if (tag == 0)
        break;
      int val = getEEGPower(buffer[i], buffer[i + 1], buffer[i + 2]) ^ poison;
      switch (tag) {
      case 0x06:
        customDelta = val;
        break;
      case 0x07:
        customTheta = val;
        break;
      case 0x08:
        customLowAlpha = val;
        break;
      case 0x09:
        customHighAlpha = val;
        break;
      }
      i += 3;
    }
    break;
  }
  case 0xEC: {
    int i = 4;
    while (i + 3 < 20) {
      uint8_t tag = buffer[i++];
      if (tag == 0)
        break;
      int val = getEEGPower(buffer[i], buffer[i + 1], buffer[i + 2]) ^ poison;
      switch (tag) {
      case 0x0A:
        customLowBeta = val;
        break;
      case 0x0B:
        customHighBeta = val;
        break;
      case 0x0C:
        customLowGamma = val;
        break;
      case 0x0D:
        customMidGamma = val;
        break;
      }
      i += 3;
    }
    int intData[15] = {0};
    intData[0] = customSignal;
    intData[1] = m_can_attention ? customAttention : 0;
    intData[2] = m_can_meditation ? customMeditation : 0;
    if (m_can_eeg_power) {
      intData[7] = customDelta;
      intData[8] = customTheta;
      intData[9] = customLowAlpha;
      intData[10] = customHighAlpha;
      intData[11] = customLowBeta;
      intData[12] = customHighBeta;
      intData[13] = customLowGamma;
      intData[14] = customMidGamma;
    }
    if (m_callbacks && m_callbacks->onBrainData) {
      m_callbacks->onBrainData(intData, 0.0, 0.0f);
    }
    break;
  }
  }
}

void ZKBrainParserCore::parseHRVPacketPayload() {
  std::vector<int> hrv;
  int i = 0;
  int checkSum = payloadLength;
  while (i < payloadLength) {
    int high = payload[i++] & 0xFF;
    checkSum += high;
    if (i >= payloadLength)
      break;
    int low = payload[i++] & 0xFF;
    checkSum += low;
    if (high == 0 && low == 0) {
      break;
    }
    if (high != 35 && low != 35) {
      int h = (high << 8) | low;
      hrv.push_back(h);
    }
  }
  checkSum &= 0xFF;
  if (payloadLength >= 3) {
    int crc = payload[payloadLength - 3] & 0xFF;
    if (!hrv.empty() && checkSum == crc && m_callbacks && m_callbacks->onRRInterval) {
      m_callbacks->onRRInterval(hrv.data(), static_cast<int>(hrv.size()));
    }
  }
}