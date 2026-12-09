# Commit every change and push to GitHub.
# Usage:  powershell -ExecutionPolicy Bypass -File scripts/push.ps1 "your commit message"
param([string]$Message = "Update frontend")
Set-Location (Split-Path $PSScriptRoot -Parent)
git add -A
if (git diff --cached --quiet) { Write-Host "Nothing to commit."; exit 0 }
git commit -m $Message
$branch = git rev-parse --abbrev-ref HEAD
git push -u origin $branch
