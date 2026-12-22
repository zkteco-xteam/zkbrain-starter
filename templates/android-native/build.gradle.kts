plugins {
    id("com.android.application") version "8.5.2"
    id("org.jetbrains.kotlin.android") version "2.0.21"
}

android {
    namespace = "com.zkteco.zkbrain.nativeapp"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.zkteco.zkbrain.nativeapp"
        minSdk = 26
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildFeatures {
        viewBinding = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
        freeCompilerArgs += listOf("-Xskip-metadata-version-check")
    }

    packaging {
        jniLibs {
            // 保留 AAR 原生 .so 符号，避免外部未安装 NDK 的开发者触发 stripDebugDebugSymbols 报错
            keepDebugSymbols += listOf("**/*.so")
        }
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.constraintlayout:constraintlayout:2.1.4")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.6")

    // Core BCI SDK & Cloud Record SDK via Offline Local Maven Repository (zkbrain-local-repo)
    implementation("com.zkteco.zkbrain:core:1.2.1")
    implementation("com.zkteco.zkbrain:zkrecord:1.2.1")
    // Jieli OTA AAR dependency
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.8.1")
}
