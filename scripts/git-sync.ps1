# Commit all changes and push to GitHub (origin/main).
# Usage: powershell -NoProfile -ExecutionPolicy Bypass -File scripts\git-sync.ps1 "commit message"
# Writes a log to git-sync.log (ignored by git).
param([string]$Message = "Website update")

Set-Location (Split-Path -Parent $PSScriptRoot)
$log = Join-Path (Get-Location) "git-sync.log"
"START $(Get-Date -Format s)" | Out-File $log

# Never commit secrets
git add -A 2>$null
$staged = git diff --cached --name-only
if ($staged | Select-String '(^|/)\.env') {
  "ABORT: an .env file was staged" | Out-File $log -Append
  git reset -q
  exit 1
}

if ($staged) {
  git commit -q -m $Message 2>&1 | Out-File $log -Append
  "committed: $(@($staged).Count) files" | Out-File $log -Append
} else {
  "nothing new to commit" | Out-File $log -Append
}

$env:GIT_TERMINAL_PROMPT = "0"
git push origin main 2>&1 | Out-File $log -Append
"push exit: $LASTEXITCODE" | Out-File $log -Append
"ahead/behind: $(git rev-list --left-right --count HEAD...origin/main)" | Out-File $log -Append
"END $(Get-Date -Format s)" | Out-File $log -Append
