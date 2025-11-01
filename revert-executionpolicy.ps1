<##
revert-executionpolicy.ps1

Interactive helper to view the current execution policy and revert the CurrentUser scope to a safer/more-restrictive value.

Usage:
  Interactive (recommended):
    powershell -ExecutionPolicy Bypass -File .\revert-executionpolicy.ps1

  Non-interactive (set policy directly):
    powershell -ExecutionPolicy Bypass -File .\revert-executionpolicy.ps1 -Policy Restricted

Valid policy values: Restricted, AllSigned, RemoteSigned, Unrestricted, Bypass, Undefined

Note: Setting `Undefined` removes the explicit policy at that scope. Use `Restricted` to be conservative.
#>
param(
    [Parameter(Mandatory=$false)]
    [ValidateSet('Restricted','AllSigned','RemoteSigned','Unrestricted','Bypass','Undefined')]
    [string]$Policy
)

Write-Host "Current execution policies:" -ForegroundColor Cyan
Get-ExecutionPolicy -List | ForEach-Object { Write-Host "Scope: $($_.Scope)  Policy: $($_.ExecutionPolicy)" }

$cur = Get-ExecutionPolicy -Scope CurrentUser -ErrorAction SilentlyContinue
if (-not $cur) { $cur = 'Undefined' }
Write-Host "\nCurrentUser policy: $cur" -ForegroundColor Yellow

if ($Policy) {
    Write-Host "Setting CurrentUser execution policy to: $Policy" -ForegroundColor Green
    try {
        Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy $Policy -Force -ErrorAction Stop
        Write-Host "Successfully set CurrentUser policy to $Policy." -ForegroundColor Green
    } catch {
        Write-Host "Failed to set policy: $_" -ForegroundColor Red
        exit 1
    }
    exit 0
}

# Interactive flow
Write-Host "\nChoose an action:" -ForegroundColor Cyan
Write-Host "  1) Set CurrentUser -> Restricted (recommended - most secure for dev)"
Write-Host "  2) Set CurrentUser -> Undefined (remove explicit CurrentUser policy)"
Write-Host "  3) Set CurrentUser -> RemoteSigned (if you prefer this)"
Write-Host "  4) Exit without changes"

$choice = Read-Host "Enter 1,2,3 or 4"
switch ($choice) {
    '1' {
        $target = 'Restricted'
    }
    '2' {
        $target = 'Undefined'
    }
    '3' {
        $target = 'RemoteSigned'
    }
    default {
        Write-Host "No changes made." -ForegroundColor Yellow
        exit 0
    }
}

Write-Host "Setting CurrentUser policy to $target..." -ForegroundColor Cyan
try {
    Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy $target -Force -ErrorAction Stop
    Write-Host "Successfully set CurrentUser policy to $target." -ForegroundColor Green
} catch {
    Write-Host "Failed to set policy: $_" -ForegroundColor Red
    Write-Host "You can run the command manually, for example:" -ForegroundColor Yellow
    Write-Host "  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Restricted -Force" -ForegroundColor Yellow
    exit 1
}

Write-Host "\nFinal execution policies:" -ForegroundColor Cyan
Get-ExecutionPolicy -List | ForEach-Object { Write-Host "Scope: $($_.Scope)  Policy: $($_.ExecutionPolicy)" }
