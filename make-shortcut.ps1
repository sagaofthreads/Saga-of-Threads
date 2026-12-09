# Creates a "Saga of Threads Billing" icon on the Desktop that opens the app in its own window.
$root   = Split-Path -Parent $PSScriptRoot
$html   = Join-Path $PSScriptRoot 'index.html'
$icon   = Join-Path $PSScriptRoot 'icons\sot.ico'
$url    = 'file:///' + (($html -replace '\\','/') -replace ' ','%20')
$browsers = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$exe = $browsers | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
$desktop = [Environment]::GetFolderPath('Desktop')
$lnk = Join-Path $desktop 'Saga of Threads Billing.lnk'
$sh = (New-Object -ComObject WScript.Shell).CreateShortcut($lnk)
if ($exe) { $sh.TargetPath = $exe; $sh.Arguments = "--app=`"$url`"" }
else      { $sh.TargetPath = $html }
$sh.WorkingDirectory = $root
$sh.IconLocation = $icon
$sh.Description = 'Saga of Threads Billing'
$sh.Save()
Write-Host ''
Write-Host '  Done! "Saga of Threads Billing" icon has been placed on your Desktop.' -ForegroundColor Green
if (-not $exe) { Write-Host '  Microsoft Edge / Google Chrome was not found. Please install one of them.' -ForegroundColor Yellow }
