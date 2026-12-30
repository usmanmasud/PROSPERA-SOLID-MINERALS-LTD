plugins {
    id("com.android.application") // includes Kotlin
}

android {
    namespace = "ng.com.prosperasolidmineralsltd.app"
    compileSdk = 37
    buildToolsVersion = "36.0.0"

    defaultConfig {
        applicationId = "ng.com.prosperasolidmineralsltd.app"
        minSdk = 26 // Android 8
        targetSdk = 37
        versionCode = 1 // raise by 1 for every Play Store upload
        versionName = "1.0"
    }

    // make-aab.ps1 sets these. The key and its password are never stored in the project.
    val keyFile = System.getenv("PROSPERA_KEY_FILE")
    val keyPassword = System.getenv("PROSPERA_KEY_PASSWORD")
    if (keyFile != null && keyPassword != null) {
        signingConfigs.create("upload") {
            storeFile = file(keyFile)
            storePassword = keyPassword
            keyAlias = "upload"
            this.keyPassword = keyPassword
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
            signingConfig = signingConfigs.findByName("upload")
        }
    }
}
