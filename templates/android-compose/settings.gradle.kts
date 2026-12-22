rootProject.name = "ZKBrainAndroidComposeStarter"

pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven { url = uri("${rootDir}/zkbrain-local-repo") }
        maven { url = uri("${rootDir}/zkrecord-local-repo") }
    }
}
