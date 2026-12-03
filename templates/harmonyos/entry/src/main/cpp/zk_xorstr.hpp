#pragma once
#include <cstddef>
#include <string>

// 军工级编译期 XOR 混淆引擎 (完美向下兼容 C++11)
namespace ZKSec {

    // 🌟 1. 纯手写 C++11 兼容的 index_sequence，不再依赖 C++14！
    template<size_t... Ints> struct index_sequence {};
    template<size_t N, size_t... Ints>
    struct make_index_sequence : make_index_sequence<N - 1, N - 1, Ints...> {};
    template<size_t... Ints>
    struct make_index_sequence<0, Ints...> {
        using type = index_sequence<Ints...>;
    };

    // 🌟 2. 核心加密容器
    template <size_t N, int K>
    class XorString {
    private:
        const char _key;
        char _encrypted[N];

        constexpr char enc(char c) const { return c ^ _key; }

    public:
        // 编译期构造，将明文字符串逐个加密固化在二进制中
        template <size_t... Is>
        constexpr XorString(const char* str, index_sequence<Is...>)
                : _key(static_cast<char>(K)), _encrypted{ enc(str[Is])... } {}

        // 🌟 核心生命周期保障容器：作为解密返回值，其栈生命周期会延续到完整表达式结束
        struct Storage {
            char buffer[N];
            operator const char*() const { return buffer; }
            operator std::string() const { return std::string(buffer, N - 1); }
            const char* c_str() const { return buffer; }
        };

        Storage decrypt() const {
            Storage s;
            for (size_t i = 0; i < N; ++i) {
                s.buffer[i] = _encrypted[i] ^ _key;
            }
            return s;
        }
    };
}

// 🌟 完美兼容的宏定义 (返回 Storage 临时对象，其生命周期在包含调用的完整表达式结束前始终有效)
#define XOR_STR(str) (ZKSec::XorString<sizeof(str), 0x5A>(str, typename ZKSec::make_index_sequence<sizeof(str)>::type()).decrypt())