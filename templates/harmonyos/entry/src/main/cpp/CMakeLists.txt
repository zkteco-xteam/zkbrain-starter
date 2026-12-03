cmake_minimum_required(VERSION 3.4.1)
project(zkbrain_napi)

set(NATIVERENDER_ROOT_PATH ${CMAKE_CURRENT_SOURCE_DIR})
include_directories(${NATIVERENDER_ROOT_PATH})

add_definitions(-DOHOS)

add_library(zkbrain_sec SHARED
    ZKBrainParserCore.cpp
    zkbrain_napi_bridge.cpp
)

target_link_libraries(zkbrain_sec PUBLIC libace_napi.z.so libhilog_ndk.z.so)
