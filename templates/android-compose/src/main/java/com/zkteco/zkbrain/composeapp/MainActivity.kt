package com.zkteco.zkbrain.composeapp

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import com.zkteco.zkbrain.ZKBrainManager
import com.zkteco.zkbrain.composeapp.ui.DashboardScreen

/**
 * Official ZKBrain Jetpack Compose Starter Template
 * Technical Support: ZKTeco BCI Team
 */
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        // 核心：初始化 ZKBrain 跨平台 SDK，注册蓝牙适配器与扫描引擎
        ZKBrainManager.init(this)

        setContent {
            MaterialTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    DashboardScreen()
                }
            }
        }
    }
}
