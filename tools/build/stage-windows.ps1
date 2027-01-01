# Assemble a local Debug run directory. Never replace the engine files or an existing output.
param(
    [string]$BuildName = 'JourneyWin64',
    [string]$ResourceBuild = $BuildName,
    [string]$OutputName = 'Untitled-Windows'
)
$ErrorActionPreference = 'Stop'
foreach ($name in $BuildName, $ResourceBuild, $OutputName) {
    if ($name -notmatch '^[a-zA-Z0-9_-]+$') { throw "Invalid build folder $name" }
}
$project = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$build = Join-Path $project 'build'
$binary = Join-Path $build "$BuildName/proj/Debug"
$resources = Join-Path $build "$ResourceBuild/data"
$output = Join-Path $build $OutputName
foreach ($file in "$binary/Untitled.exe", "$resources/main.js", "$resources/src/settings.json") {
    if (!(Test-Path -LiteralPath $file -PathType Leaf)) { throw "Missing $file" }
}
if (Test-Path -LiteralPath $output) { throw "Choose a new output folder. Already exists: $output" }

# Creator 3.8.5 can copy an older Debug CRT next to a VS 2022 executable.
# Use the development machine's installed runtime instead. This is not a redistributable.
$crt = Get-Item -LiteralPath "$env:SystemRoot/System32/msvcp140d.dll"
if ($crt.VersionInfo.FileMinorPart -lt 40) { throw 'Install the matching Visual Studio 2022 Debug CRT.' }
New-Item -ItemType Directory -Path $output | Out-Null
Get-ChildItem -LiteralPath $binary -File |
    Where-Object { $_.Extension -in '.exe','.dll','.json','.bin' -and $_.Name -notmatch '^(msvcp140|msvcrt|ucrtbase|vcruntime140)' } |
    Copy-Item -Destination $output
Copy-Item -LiteralPath $resources -Destination "$output/Resources" -Recurse
Write-Output (Join-Path $output 'Untitled.exe')
