#ifndef ZKBRAIN_CORE_SEC_H
#define ZKBRAIN_CORE_SEC_H
#include <stdbool.h>
#include <stdint.h>

#ifdef __cplusplus
#include <string>
extern "C" {
#endif

/**
 * 核心解密逻辑：拼接并还原混淆后的公钥
 * 纯 C 接口，确保 iOS cinterop 和 Android JNI 都能兼容
 * 返回的指针需要调用 free_reconstructed_public_key 释放
 */
char* get_reconstructed_public_key();
char* get_reconstructed_public_key_ios();

/**
 * 释放由 get_reconstructed_public_key 分配的内存
 */
void free_reconstructed_public_key(void* key);

#ifndef ZK_API
#if defined(_WIN32)
#define ZK_API __declspec(dllexport)
#else
#define ZK_API __attribute__((visibility("default")))
#endif
#endif

// 🌟 核心防线：三元动态混淆安全状态令牌 (杜绝单点 Patch)
ZK_API extern uint32_t g_sec_token_a;
ZK_API extern uint32_t g_sec_token_b;
ZK_API extern uint32_t g_sec_token_c;

void zkbrain_sec_set_authorized(bool authorized);
bool zkbrain_sec_is_authorized();

#ifdef __cplusplus
}
std::string get_host_app_id();
#endif

#endif // ZKBRAIN_CORE_SEC_H
