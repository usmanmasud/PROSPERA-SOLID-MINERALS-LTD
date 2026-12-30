# Makes the signed file for Google Play. Creates your signing key the first time.
param(
    [string]$KeyFile = "$HOME\ProsperaSigningKey\upload-key.jks",
    [string]$Gradle = "$HOME\ProsperaTools\gradle\bin\gradle.bat"
)
$ErrorActionPreference = "Stop"
if (-not (Test-Path $Gradle)) { $Gradle = "$PSScriptRoot\gradlew.bat" }
foreach ($java in "$HOME\ProsperaTools\jdk", "C:\Program Files\Android\Android Studio\jbr") {
    if (-not $env:JAVA_HOME -and (Test-Path "$java\bin\keytool.exe")) { $env:JAVA_HOME = $java }
}
if (-not $env:JAVA_HOME) { Write-Host "Java not found. Install Android Studio or set JAVA_HOME."; exit 1 }
if (-not $env:ANDROID_HOME) { $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk" }
$keytool = "$env:JAVA_HOME\bin\keytool.exe"

function Read-Password($prompt) {
    $secure = Read-Host $prompt -AsSecureString
    (New-Object System.Net.NetworkCredential('', $secure)).Password
}

$askedHere = -not $env:PROSPERA_KEY_PASSWORD
try {
    if (Test-Path $KeyFile) {
        if ($askedHere) { $env:PROSPERA_KEY_PASSWORD = Read-Password "Signing key password" }
        & $keytool -list -keystore $KeyFile -alias upload -storepass:env PROSPERA_KEY_PASSWORD | Out-Null
        if ($LASTEXITCODE -ne 0) { Write-Host "That password does not open the key."; exit 1 }
    } else {
        if ($askedHere) {
            $first = Read-Password "Choose a password for your new signing key (at least 8 characters)"
            if ($first.Length -lt 8) { Write-Host "Too short. Run this again."; exit 1 }
            if ($first -cne (Read-Password "Type it again")) { Write-Host "They do not match. Run this again."; exit 1 }
            $env:PROSPERA_KEY_PASSWORD = $first
        }
        New-Item -ItemType Directory -Force (Split-Path $KeyFile) | Out-Null
        & $keytool -genkeypair -keystore $KeyFile -alias upload -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Prospera Solid Minerals Ltd" -storepass:env PROSPERA_KEY_PASSWORD
        if ($LASTEXITCODE -ne 0) { Write-Host "Could not create the key."; exit 1 }
        Write-Host "Key created: $KeyFile"
        Write-Host "Back up this file and its password now. You need them for every update."
    }

    $env:PROSPERA_KEY_FILE = $KeyFile
    & $Gradle -p $PSScriptRoot bundleRelease assembleRelease --no-daemon --console=plain
    if ($LASTEXITCODE -ne 0) { Write-Host "The build failed. See the messages above."; exit 1 }
    Write-Host "`nUpload this file to Google Play:"
    Write-Host "$PSScriptRoot\app\build\outputs\bundle\release\app-release.aab"
} finally {
    $env:PROSPERA_KEY_FILE = $null
    if ($askedHere) { $env:PROSPERA_KEY_PASSWORD = $null }
}
