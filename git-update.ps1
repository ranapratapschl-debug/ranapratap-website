$ErrorActionPreference = "Continue"
Set-Location C:\Ranapratap\school-website
$log = "C:\Ranapratap\school-website\git-update.log"
"START $(Get-Date)" | Out-File $log

# Leftover diagnostic files from earlier checks
Remove-Item scripts\feature-check.mjs, check.txt, info.txt, info2.txt, info3.txt, size.txt, prog.txt, adm.txt, n.txt, gen.log, tsc.txt, tsc2.log, feature-check.txt, upload-check.txt, push.txt, sync.txt -ErrorAction SilentlyContinue

$f = Get-ChildItem public\photos -Recurse -File
"photos: $($f.Count) files, $([math]::Round(($f | Measure-Object Length -Sum).Sum/1MB,1)) MB" | Out-File $log -Append

git add -A 2>&1 | Out-File $log -Append
"staged files: $((git diff --cached --name-only | Measure-Object).Count)" | Out-File $log -Append
"env staged (must be empty): $(git diff --cached --name-only | Select-String '\.env')" | Out-File $log -Append
git diff --cached --name-only | Where-Object { $_ -notlike 'public/photos/*' } | Out-File $log -Append

if (git diff --cached --name-only | Select-String '\.env') {
  "ABORT: env file staged" | Out-File $log -Append
  git reset -q
  exit 1
}

git commit -q -m "Bulletin bar, slider auto change + add from link, web-sized gallery photos, compact About section, remove Wellness/Meditation home sections" 2>&1 | Out-File $log -Append
$env:GIT_TERMINAL_PROMPT = "0"
git push origin main 2>&1 | Out-File $log -Append
"push exit: $LASTEXITCODE" | Out-File $log -Append
git fetch -q origin 2>&1 | Out-File $log -Append
"ahead/behind: $(git rev-list --left-right --count HEAD...origin/main)" | Out-File $log -Append
"status: $((git status --short | Measure-Object).Count) uncommitted" | Out-File $log -Append
"END $(Get-Date)" | Out-File $log -Append
