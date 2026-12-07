param([string]$Url = "/", [string]$Name = "home-phone", [string]$Size = "375,5600")
Set-Location (Split-Path -Parent $PSScriptRoot)
$file = "$((Resolve-Path shots).Path)\$Name.png"
Remove-Item $file -ErrorAction SilentlyContinue
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$p = Start-Process -FilePath $chrome -PassThru -WindowStyle Hidden -RedirectStandardError "shot1.err" -ArgumentList @(
  "--headless", "--disable-gpu", "--no-first-run", "--hide-scrollbars", "--force-prefers-reduced-motion",
  "--user-data-dir=C:\Ranapratap\school-website\.chrome-shots", "--window-size=$Size",
  "--virtual-time-budget=8000", "--screenshot=`"$file`"", "http://localhost:3123$Url")
$p.WaitForExit(60000) | Out-Null
"exit=$($p.ExitCode) exists=$(Test-Path $file)" | Out-File shot1.log
