<#
fix-npm-executionpolicy.ps1

Safe helper script: sets CurrentUser policy to RemoteSigned (does NOT require Admin), runs npm install,
then prints instructions how to revert. This script does not change MachineScope or AllUsers.

Usage:
  - Open PowerShell (your normal shell) and run:
      powershell -ExecutionPolicy Bypass -File .\fix-npm-executionpolicy.ps1
  - Or run the commands manually as shown in README or below.
#>

Write-Host "Checking current execution policies..." -ForegroundColor Cyan
Get-ExecutionPolicy -List | ForEach-Object { Write-Host "Scope:" $_.Scope "Policy:" $_.ExecutionPolicy }

$cur = Get-ExecutionPolicy -Scope CurrentUser -ErrorAction SilentlyContinue
if (-not $cur) { $cur = "Undefined" }
Write-Host "CurrentUser execution policy:" $cur -ForegroundColor Yellow

# Only change if it's more restrictive than RemoteSigned
if ($cur -ne 'RemoteSigned') {
    Write-Host "Setting CurrentUser execution policy to RemoteSigned (safe for dev)." -ForegroundColor Green
    try {
        Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force -ErrorAction Stop
        Write-Host "Execution policy set to RemoteSigned for CurrentUser." -ForegroundColor Green
    } catch {
        Write-Host "Failed to set execution policy: $_" -ForegroundColor Red
        Write-Host "You can run the command manually or use a Process-scope bypass." -ForegroundColor Yellow
        exit 1
    }
} else {
    Write-Host "CurrentUser policy already RemoteSigned. Skipping change." -ForegroundColor Green
}

# Run npm install using npm.cmd to avoid PS wrapper issues
Write-Host "Running npm install (using npm.cmd)." -ForegroundColor Cyan
$npm = Join-Path $env:windir 'System32\cmd.exe'
# Use cmd /c npm.cmd install to avoid npm.ps1 wrapper and policy issues
$cmd = "cmd /c npm install"
$proc = Start-Process -FilePath $npm -ArgumentList "/c npm install" -NoNewWindow -Wait -PassThru
if ($proc.ExitCode -eq 0) {
    Write-Host "npm install completed successfully." -ForegroundColor Green
} else {
    Write-Host "npm install exited with code $($proc.ExitCode)." -ForegroundColor Red
    Write-Host "Try running: cmd /c npm install  OR Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force; npm install" -ForegroundColor Yellow
}

Write-Host "\nTo revert the CurrentUser policy, run:" -ForegroundColor Cyan
Write-Host "  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Restricted -Force" -ForegroundColor Yellow
Write-Host "Or set it back to whichever policy you prefer as shown by Get-ExecutionPolicy -List." -ForegroundColor Yellow
