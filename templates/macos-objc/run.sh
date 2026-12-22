#!/bin/bash
# 一键编译打包并启动 ZKBrain macOS Objective-C Starter (.app)
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../../.." && pwd)"
ARCH="$(uname -m)"

if [[ "$ARCH" == "arm64" ]]; then
    KOTLIN_TARGET="macosArm64"
    GRADLE_TASK="linkReleaseFrameworkMacosArm64"
    XC_SLICE="macos-arm64"
else
    KOTLIN_TARGET="macosX64"
    GRADLE_TASK="linkReleaseFrameworkMacosX64"
    XC_SLICE="macos-x86_64"
fi

# 优先使用本地 Frameworks/ 内的 xcframework 或 framework，其次回退到根目录构建产物
FW_DIR=""
if [[ -d "$SCRIPT_DIR/Frameworks/zkbrain_parser.xcframework/$XC_SLICE/zkbrain_parser.framework" ]]; then
    FW_DIR="$SCRIPT_DIR/Frameworks/zkbrain_parser.xcframework/$XC_SLICE"
elif [[ -d "$SCRIPT_DIR/Frameworks/zkbrain_parser.xcframework/macos-arm64_x86_64/zkbrain_parser.framework" ]]; then
    FW_DIR="$SCRIPT_DIR/Frameworks/zkbrain_parser.xcframework/macos-arm64_x86_64"
elif [[ -d "$SCRIPT_DIR/Frameworks/zkbrain_parser.framework" ]]; then
    FW_DIR="$SCRIPT_DIR/Frameworks"
elif [[ -d "$ROOT_DIR/zkbrain/build/bin/$KOTLIN_TARGET/releaseFramework/zkbrain_parser.framework" ]]; then
    FW_DIR="$ROOT_DIR/zkbrain/build/bin/$KOTLIN_TARGET/releaseFramework"
fi

if [[ -z "$FW_DIR" ]]; then
    echo "❌ 未找到 $ARCH 架构的 zkbrain_parser.framework，请先在项目根目录执行："
    echo "   ./gradlew :zkbrain:${GRADLE_TASK}"
    exit 1
fi

APP_NAME="ZKBrainMacOSObjCStarter"
BUILD_DIR="$SCRIPT_DIR/build"
APP_BUNDLE="$BUILD_DIR/$APP_NAME.app"
MACOS_DIR="$APP_BUNDLE/Contents/MacOS"

rm -rf "$APP_BUNDLE"
mkdir -p "$MACOS_DIR"

echo "🔨 使用 Framework: $FW_DIR/zkbrain_parser.framework"
echo "🔨 编译 Objective-C 源码 ($ARCH)..."

clang -fobjc-arc -arch "$ARCH" -mmacosx-version-min=11.0 \
    -F"$FW_DIR" \
    -I"$SCRIPT_DIR/Sources" \
    "$SCRIPT_DIR/Sources"/*.m \
    -framework Cocoa \
    -framework CoreBluetooth \
    -framework Foundation \
    -framework zkbrain_parser \
    -lc++ \
    -o "$MACOS_DIR/$APP_NAME"

sed "s/\$(EXECUTABLE_NAME)/$APP_NAME/g" "$SCRIPT_DIR/Info.plist" > "$APP_BUNDLE/Contents/Info.plist"
codesign --force --deep --sign - "$APP_BUNDLE" >/dev/null 2>&1 || true

LOG_FILE="/tmp/zkbrain_macos_objc.log"
pkill -f "$APP_NAME.app/Contents/MacOS/$APP_NAME" >/dev/null 2>&1 || true
: > "$LOG_FILE"

echo "✅ 打包完成: $APP_BUNDLE"
echo "🚀 正在启动 $APP_NAME (日志输出至 $LOG_FILE)..."
open -n --stdout "$LOG_FILE" --stderr "$LOG_FILE" "$APP_BUNDLE"
