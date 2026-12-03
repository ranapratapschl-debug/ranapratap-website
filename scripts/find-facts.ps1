Set-Location C:\Ranapratap\school-website
$out = "C:\Ranapratap\school-website\facts2.txt"
$files = Get-ChildItem app, components, sections, lib -Recurse -Include *.tsx, *.ts
$pattern = '2005|Class(es)? 1 to|1\s*(to|–|-)\s*12|Class 1[12]|11 – 12|Arts|Commerce|Science stream|streams|MPBSE|UPMSP|Madhyamik|senior classes|Senior Secondary|\[Founder'
Select-String -Path $files -Pattern $pattern | ForEach-Object {
  "$($_.Path.Replace('C:\Ranapratap\school-website\',''))`:$($_.LineNumber): $($_.Line.Trim())"
} | Out-File $out -Width 400
"--- tsc ---" | Out-File $out -Append
cmd /c "npx tsc --noEmit -p . 2>&1" | Out-File $out -Append
"DONE" | Out-File $out -Append
