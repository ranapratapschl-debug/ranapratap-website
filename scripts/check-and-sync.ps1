# Type-check, then commit + push only if it passes. Log: check.log (ignored by git).
param([string]$Message = "Website update")
Set-Location (Split-Path -Parent $PSScriptRoot)
$log = Join-Path (Get-Location) "check.log"
"tsc:" | Out-File $log
$tsc = cmd /c "npx tsc --noEmit -p . 2>&1"
$code = $LASTEXITCODE
$tsc | Out-File $log -Append
"tsc exit: $code" | Out-File $log -Append
if ($code -ne 0) { "NOT PUSHED (type errors)" | Out-File $log -Append; exit 1 }
& (Join-Path $PSScriptRoot "git-sync.ps1") $Message
Get-Content (Join-Path (Get-Location) "git-sync.log") | Out-File $log -Append
