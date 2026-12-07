#Requires -Version 5.1
[CmdletBinding()]
param()
$ErrorActionPreference = "Stop"
$ProjectRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
Set-Location $ProjectRoot

function Write-Info([string]$msg) { Write-Host "[secure-push] $msg" }

$git = Get-Command git -ErrorAction SilentlyContinue
if (-not $git) { Write-Info "skip: git not found"; exit 0 }

$inside = & git rev-parse --is-inside-work-tree 2>$null
if ($LASTEXITCODE -ne 0 -or "$inside".Trim() -ne "true") { Write-Info "skip: not a git work tree"; exit 0 }
if (-not (Test-Path -LiteralPath ".githooks")) { Write-Host "[secure-push] .githooks missing" -ForegroundColor Red; exit 1 }

& git config core.hooksPath .githooks
if ($LASTEXITCODE -ne 0) { Write-Host "[secure-push] git config failed" -ForegroundColor Red; exit $LASTEXITCODE }

# Ensure local safety defaults.
& git config push.default simple
& git config pull.rebase false
Write-Info "core.hooksPath=.githooks"
Write-Info "Hooks enabled: pre-commit, pre-push (secret scan + protected-branch guard)"
