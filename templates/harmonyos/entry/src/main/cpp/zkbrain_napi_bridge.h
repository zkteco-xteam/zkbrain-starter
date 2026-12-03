#ifndef ZKBRAIN_NAPI_BRIDGE_H
#define ZKBRAIN_NAPI_BRIDGE_H

#include <napi/native_api.h>
#include "ZKBrainParserCore.h"

#ifdef __cplusplus
extern "C" {
#endif

/**
 * 🌟 鸿蒙 NEXT NAPI 接口初始化函数
 */
napi_value ZKBrainParserNapiInit(napi_env env, napi_value exports);

#ifdef __cplusplus
}
#endif

#endif // ZKBRAIN_NAPI_BRIDGE_H
