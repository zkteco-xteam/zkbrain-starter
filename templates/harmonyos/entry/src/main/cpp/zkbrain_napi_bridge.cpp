#include "zkbrain_napi_bridge.h"
#include <hilog/log.h>
#include <cstring>
#include <mutex>
#include <vector>

#define LOG_TAG "ZKBrainNapi"
#define LOGI(...) ((void)OH_LOG_Print(LOG_APP, LOG_INFO, 0xFF00, LOG_TAG, __VA_ARGS__))

struct BrainEventData {
    int values[15];
    double hwVersion;
    float temperature;
};

struct GravityEventData {
    int x;
    int y;
    int z;
};

struct QuatEventData {
    float q0;
    float q1;
    float q2;
    float q3;
};

struct HarmonyContext {
    ZKBrainParserCore* core = nullptr;
    std::mutex rawMtx;
    std::vector<int> rawBatch;
    napi_threadsafe_function tsfnBrainData = nullptr;
    napi_threadsafe_function tsfnRawBatch = nullptr;
    napi_threadsafe_function tsfnGravity = nullptr;
    napi_threadsafe_function tsfnQuaternion = nullptr;
    napi_threadsafe_function tsfnRRInterval = nullptr;
};

static void CallJsBrainData(napi_env env, napi_value jsCb, void* /*ctx*/, void* data) {
    auto* payload = static_cast<BrainEventData*>(data);
    if (!payload) return;
    if (env && jsCb) {
        napi_value arr;
        napi_create_array_with_length(env, 15, &arr);
        for (int i = 0; i < 15; ++i) {
            napi_value v;
            napi_create_int32(env, payload->values[i], &v);
            napi_set_element(env, arr, i, v);
        }
        napi_value hw, temp, undef, ret;
        napi_create_double(env, payload->hwVersion, &hw);
        napi_create_double(env, static_cast<double>(payload->temperature), &temp);
        napi_get_undefined(env, &undef);
        napi_value argv[3] = { arr, hw, temp };
        napi_call_function(env, undef, jsCb, 3, argv, &ret);
    }
    delete payload;
}

static void CallJsRawBatch(napi_env env, napi_value jsCb, void* /*ctx*/, void* data) {
    auto* batch = static_cast<std::vector<int>*>(data);
    if (!batch) return;
    if (env && jsCb) {
        napi_value arr;
        napi_create_array_with_length(env, batch->size(), &arr);
        for (size_t i = 0; i < batch->size(); ++i) {
            napi_value v;
            napi_create_int32(env, (*batch)[i], &v);
            napi_set_element(env, arr, static_cast<uint32_t>(i), v);
        }
        napi_value undef, ret;
        napi_get_undefined(env, &undef);
        napi_call_function(env, undef, jsCb, 1, &arr, &ret);
    }
    delete batch;
}

static void CallJsGravity(napi_env env, napi_value jsCb, void* /*ctx*/, void* data) {
    auto* g = static_cast<GravityEventData*>(data);
    if (!g) return;
    if (env && jsCb) {
        napi_value x, y, z, undef, ret;
        napi_create_int32(env, g->x, &x);
        napi_create_int32(env, g->y, &y);
        napi_create_int32(env, g->z, &z);
        napi_get_undefined(env, &undef);
        napi_value argv[3] = { x, y, z };
        napi_call_function(env, undef, jsCb, 3, argv, &ret);
    }
    delete g;
}

static void CallJsQuaternion(napi_env env, napi_value jsCb, void* /*ctx*/, void* data) {
    auto* q = static_cast<QuatEventData*>(data);
    if (!q) return;
    if (env && jsCb) {
        napi_value q0, q1, q2, q3, undef, ret;
        napi_create_double(env, q->q0, &q0);
        napi_create_double(env, q->q1, &q1);
        napi_create_double(env, q->q2, &q2);
        napi_create_double(env, q->q3, &q3);
        napi_get_undefined(env, &undef);
        napi_value argv[4] = { q0, q1, q2, q3 };
        napi_call_function(env, undef, jsCb, 4, argv, &ret);
    }
    delete q;
}

static void CallJsRR(napi_env env, napi_value jsCb, void* /*ctx*/, void* data) {
    auto* rr = static_cast<std::vector<int>*>(data);
    if (!rr) return;
    if (env && jsCb) {
        napi_value arr;
        napi_create_array_with_length(env, rr->size(), &arr);
        for (size_t i = 0; i < rr->size(); ++i) {
            napi_value v;
            napi_create_int32(env, (*rr)[i], &v);
            napi_set_element(env, arr, static_cast<uint32_t>(i), v);
        }
        napi_value undef, ret;
        napi_get_undefined(env, &undef);
        napi_call_function(env, undef, jsCb, 1, &arr, &ret);
    }
    delete rr;
}

static void ReleaseTsnfs(HarmonyContext* ctx) {
    auto rel = [](napi_threadsafe_function& fn) {
        if (fn) {
            napi_release_threadsafe_function(fn, napi_tsfn_abort);
            fn = nullptr;
        }
    };
    rel(ctx->tsfnBrainData);
    rel(ctx->tsfnRawBatch);
    rel(ctx->tsfnGravity);
    rel(ctx->tsfnQuaternion);
    rel(ctx->tsfnRRInterval);
}

static HarmonyContext* UnwrapCtx(napi_env env, napi_value arg) {
    uint64_t ptrValue = 0;
    bool loss = false;
    if (napi_get_value_bigint_uint64(env, arg, &ptrValue, &loss) != napi_ok) return nullptr;
    return reinterpret_cast<HarmonyContext*>(ptrValue);
}

static napi_value NativeCreateParser(napi_env env, napi_callback_info /*info*/) {
    auto* ctx = new HarmonyContext();
    ctx->core = new ZKBrainParserCore();
    ctx->rawBatch.reserve(32);

    napi_value result;
    napi_create_bigint_uint64(env, reinterpret_cast<uint64_t>(ctx), &result);
    return result;
}

static napi_value NativeSetCallbacks(napi_env env, napi_callback_info info) {
    size_t argc = 6;
    napi_value args[6];
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);
    if (argc < 1) return nullptr;

    HarmonyContext* ctx = UnwrapCtx(env, args[0]);
    if (!ctx || !ctx->core) return nullptr;

    ReleaseTsnfs(ctx);

    auto makeTsfn = [&](size_t idx, const char* name, napi_threadsafe_function_call_js cb) -> napi_threadsafe_function {
        if (idx >= argc) return nullptr;
        napi_valuetype t = napi_undefined;
        napi_typeof(env, args[idx], &t);
        if (t != napi_function) return nullptr;
        napi_value resName;
        napi_create_string_utf8(env, name, NAPI_AUTO_LENGTH, &resName);
        napi_threadsafe_function tsfn = nullptr;
        napi_create_threadsafe_function(env, args[idx], nullptr, resName, 0, 1, nullptr, nullptr, nullptr, cb, &tsfn);
        return tsfn;
    };

    ctx->tsfnBrainData = makeTsfn(1, "onBrainData", CallJsBrainData);
    ctx->tsfnRawBatch = makeTsfn(2, "onRawBatch", CallJsRawBatch);
    ctx->tsfnGravity = makeTsfn(3, "onGravity", CallJsGravity);
    ctx->tsfnQuaternion = makeTsfn(4, "onQuaternion", CallJsQuaternion);
    ctx->tsfnRRInterval = makeTsfn(5, "onRRInterval", CallJsRR);

    ctx->core->setCallbacks(
        [ctx](const int* data, double hw, float temp) {
            if (!ctx->tsfnBrainData || !data) return;
            auto* ev = new BrainEventData();
            std::memcpy(ev->values, data, sizeof(int) * 15);
            ev->hwVersion = hw;
            ev->temperature = temp;
            if (napi_call_threadsafe_function(ctx->tsfnBrainData, ev, napi_tsfn_nonblocking) != napi_ok) delete ev;
        },
        [ctx](int raw) {
            if (!ctx->tsfnRawBatch) return;
            std::vector<int>* flushBatch = nullptr;
            {
                std::lock_guard<std::mutex> lk(ctx->rawMtx);
                ctx->rawBatch.push_back(raw);
                if (ctx->rawBatch.size() >= 16) {
                    flushBatch = new std::vector<int>(std::move(ctx->rawBatch));
                    ctx->rawBatch.clear();
                    ctx->rawBatch.reserve(32);
                }
            }
            if (flushBatch) {
                if (napi_call_threadsafe_function(ctx->tsfnRawBatch, flushBatch, napi_tsfn_nonblocking) != napi_ok) delete flushBatch;
            }
        },
        [ctx](int x, int y, int z) {
            if (!ctx->tsfnGravity) return;
            auto* g = new GravityEventData{x, y, z};
            if (napi_call_threadsafe_function(ctx->tsfnGravity, g, napi_tsfn_nonblocking) != napi_ok) delete g;
        },
        [ctx](const int* vals, int count) {
            if (!ctx->tsfnRRInterval || !vals || count <= 0) return;
            auto* vec = new std::vector<int>(vals, vals + count);
            if (napi_call_threadsafe_function(ctx->tsfnRRInterval, vec, napi_tsfn_nonblocking) != napi_ok) delete vec;
        },
        [ctx](float q0, float q1, float q2, float q3) {
            if (!ctx->tsfnQuaternion) return;
            auto* q = new QuatEventData{q0, q1, q2, q3};
            if (napi_call_threadsafe_function(ctx->tsfnQuaternion, q, napi_tsfn_nonblocking) != napi_ok) delete q;
        }
    );
    return nullptr;
}

static napi_value NativeParseBytes(napi_env env, napi_callback_info info) {
    size_t argc = 2;
    napi_value args[2];
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);
    if (argc < 2) return nullptr;

    HarmonyContext* ctx = UnwrapCtx(env, args[0]);
    if (!ctx || !ctx->core) return nullptr;

    bool isAb = false;
    bool isTa = false;
    napi_is_arraybuffer(env, args[1], &isAb);
    napi_is_typedarray(env, args[1], &isTa);

    void* bufferData = nullptr;
    size_t bufferLength = 0;
    if (isAb) {
        if (napi_get_arraybuffer_info(env, args[1], &bufferData, &bufferLength) != napi_ok) {
            return nullptr;
        }
    } else if (isTa) {
        napi_typedarray_type taType;
        napi_value ab;
        size_t byteOffset = 0;
        if (napi_get_typedarray_info(env, args[1], &taType, &bufferLength, &bufferData, &ab, &byteOffset) != napi_ok) {
            return nullptr;
        }
        if (taType != napi_uint8_array && taType != napi_uint8_clamped_array && taType != napi_int8_array) {
            return nullptr;
        }
    }

    if (bufferData && bufferLength > 0) {
        ctx->core->parseBytes(static_cast<const uint8_t*>(bufferData), static_cast<int>(bufferLength));
    }
    return nullptr;
}

static napi_value NativeResetParser(napi_env env, napi_callback_info info) {
    size_t argc = 1;
    napi_value args[1];
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);
    if (argc < 1) return nullptr;
    HarmonyContext* ctx = UnwrapCtx(env, args[0]);
    if (ctx && ctx->core) ctx->core->reset();
    return nullptr;
}

static napi_value NativeSetDeviceMode(napi_env env, napi_callback_info info) {
    size_t argc = 2;
    napi_value args[2];
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);
    if (argc < 2) return nullptr;
    HarmonyContext* ctx = UnwrapCtx(env, args[0]);
    int32_t mode = 0;
    napi_get_value_int32(env, args[1], &mode);
    if (ctx && ctx->core) ctx->core->setDeviceMode(mode);
    return nullptr;
}

static napi_value NativeDestroyParser(napi_env env, napi_callback_info info) {
    size_t argc = 1;
    napi_value args[1];
    napi_get_cb_info(env, info, &argc, args, nullptr, nullptr);
    if (argc < 1) return nullptr;

    HarmonyContext* ctx = UnwrapCtx(env, args[0]);
    if (ctx) {
        if (ctx->core) {
            ctx->core->setCallbacks(nullptr, nullptr, nullptr, nullptr, nullptr);
        }
        ReleaseTsnfs(ctx);
        delete ctx->core;
        delete ctx;
    }
    return nullptr;
}

napi_value ZKBrainParserNapiInit(napi_env env, napi_value exports) {
    napi_property_descriptor desc[] = {
        { "createParser", nullptr, NativeCreateParser, nullptr, nullptr, nullptr, napi_default, nullptr },
        { "setCallbacks", nullptr, NativeSetCallbacks, nullptr, nullptr, nullptr, napi_default, nullptr },
        { "parseBytes", nullptr, NativeParseBytes, nullptr, nullptr, nullptr, napi_default, nullptr },
        { "resetParser", nullptr, NativeResetParser, nullptr, nullptr, nullptr, napi_default, nullptr },
        { "setDeviceMode", nullptr, NativeSetDeviceMode, nullptr, nullptr, nullptr, napi_default, nullptr },
        { "destroyParser", nullptr, NativeDestroyParser, nullptr, nullptr, nullptr, napi_default, nullptr },
    };
    napi_define_properties(env, exports, sizeof(desc) / sizeof(desc[0]), desc);
    return exports;
}

static napi_module zkbrainModule = {
    1,
    0,
    nullptr,
    ZKBrainParserNapiInit,
    "zkbrain_sec",
    nullptr,
    { nullptr, nullptr, nullptr, nullptr },
};

#if defined(_MSC_VER)
#define ZKBRAIN_CONSTRUCTOR_ATTR
#else
#define ZKBRAIN_CONSTRUCTOR_ATTR __attribute__((constructor))
#endif

extern "C" ZKBRAIN_CONSTRUCTOR_ATTR void RegisterZkbrainNapiModule(void) {
    napi_module_register(&zkbrainModule);
}
