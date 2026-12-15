param([Parameter(Mandatory=$true)][string]$JavaHome,[Parameter(Mandatory=$true)][string]$SdkRoot)
$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$env:JAVA_HOME=$JavaHome
$env:PATH="$JavaHome/bin;"+$env:PATH
$bt=Join-Path $SdkRoot 'build-tools/35.0.0'
$jar=Join-Path $SdkRoot 'platforms/android-35/android.jar'
function Check { if ($LASTEXITCODE -ne 0) { throw "Build failed: $LASTEXITCODE" } }
& node embed-fonts.cjs
Check
New-Item -ItemType Directory -Force build/classes,build/dex,output | Out-Null
& "$bt/aapt.exe" package -f -M AndroidManifest.xml -I $jar -A assets -S res -F build/unsigned.apk
Check
& "$JavaHome/bin/javac.exe" -encoding UTF-8 -source 8 -target 8 -classpath $jar -d build/classes src/Main.java
Check
$classes=@(Get-ChildItem build/classes -Recurse -Filter *.class | ForEach-Object FullName)
& "$bt/d8.bat" --lib $jar --output build/dex @classes
Check
Push-Location build/dex
try { & "$bt/aapt.exe" add ../unsigned.apk classes.dex; Check } finally { Pop-Location }
& "$bt/zipalign.exe" -f 4 build/unsigned.apk output/Python-Ten-Quiz-unsigned.apk
Check
Write-Host 'Unsigned APK created at output/Python-Ten-Quiz-unsigned.apk. Sign it with your own key before installation.'
