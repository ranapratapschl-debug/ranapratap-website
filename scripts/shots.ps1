# Screenshot pages at several device widths. Expects `npx next start -p 3123` to be running.
param([string]$Pages = "home=/", [string]$Sizes = "phone=375x5600,tablet=768x4800,laptop=1280x4400")
Set-Location (Split-Path -Parent $PSScriptRoot)
$log = "shots.log"
"start $(Get-Date -Format s)" | Out-File $log
$browser = "C:\Program Files\Google\Chrome\Application\chrome.exe"
New-Item -ItemType Directory -Force shots | Out-Null
$dir = (Resolve-Path shots).Path
foreach ($pp in $Pages.Split(",")) {
  $pname, $url = $pp.Split("=")
  foreach ($ss in $Sizes.Split(",")) {
    $sname, $wh = $ss.Split("=")
    $file = "$dir\$pname-$sname.png"
    Remove-Item $file -ErrorAction SilentlyContinue
    $args = @("--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-prefers-reduced-motion",
      "--user-data-dir=$env:TEMP\rp-shots-$sname", "--window-size=$($wh.Replace('x', ','))",
      "--virtual-time-budget=10000", "--screenshot=$file", "http://localhost:3123$url")
    Start-Process -FilePath $browser -ArgumentList $args -Wait -WindowStyle Hidden
    for ($i = 0; $i -lt 20 -and -not (Test-Path $file); $i++) { Start-Sleep 1 }
    "shot $pname-$sname : $(Test-Path $file)" | Out-File $log -Append
  }
}
"DONE $(Get-Date -Format s)" | Out-File $log -Append
