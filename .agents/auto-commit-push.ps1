$ErrorActionPreference = 'Continue'

$repoRoot = Split-Path -Parent $PSScriptRoot
$gitTmp = Join-Path $repoRoot '.git\tmp'
if (-not (Test-Path -LiteralPath $gitTmp)) {
    try { New-Item -ItemType Directory -Path $gitTmp -Force | Out-Null } catch { }
}
$env:TEMP = $gitTmp
$env:TMP = $gitTmp
$env:TMPDIR = $gitTmp
$logFile = Join-Path $repoRoot '.git\antigravity-auto-push.log'
$timestamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'

function Write-Log {
    param([string]$Message)
    try {
        Add-Content -LiteralPath $logFile -Value "[$timestamp] $Message" -Encoding UTF8
    } catch { }
}

function Exit-Allow {
    [Console]::Out.WriteLine('{"decision":"allow"}')
    exit 0
}

# Read hook payload from stdin
$rawInput = ''
try {
    $rawInput = [Console]::In.ReadToEnd()
} catch { }

$payload = $null
if (-not [string]::IsNullOrWhiteSpace($rawInput)) {
    try {
        $payload = $rawInput | ConvertFrom-Json
    } catch {
        Write-Log "Failed to parse stdin JSON: $($_.Exception.Message)"
    }
}

# Only auto-commit/push on normal prompt completion
if ($null -ne $payload -and $null -ne $payload.terminationReason -and $payload.terminationReason -ne '' -and $payload.terminationReason -ne 'NO_TOOL_CALL') {
    Write-Log "Skipped due to terminationReason=$($payload.terminationReason)"
    Exit-Allow
}

if (-not (Test-Path -LiteralPath $repoRoot)) {
    Write-Log "Repo root not found: $repoRoot"
    Exit-Allow
}

# Ensure we are inside a git work tree
$isRepo = (& git -C $repoRoot rev-parse --is-inside-work-tree 2>$null)
if ($LASTEXITCODE -ne 0 -or $isRepo -ne 'true') {
    Write-Log "Not a git repository: $repoRoot"
    Exit-Allow
}

# Check working tree status
$statusLines = @(& git -c core.quotepath=false -C $repoRoot status --porcelain 2>$null)
$hasTrackedChanges = $false
$untrackedPaths = @()

foreach ($line in $statusLines) {
    if ([string]::IsNullOrWhiteSpace($line) -or $line.Length -lt 4) { continue }
    $code = $line.Substring(0, 2)
    $relPath = $line.Substring(3)
    if ($relPath.StartsWith('"') -and $relPath.EndsWith('"') -and $relPath.Length -ge 2) {
        $relPath = $relPath.Substring(1, $relPath.Length - 2)
    }

    if ($code -eq '??') {
        $trimmed = $relPath.TrimEnd('/', '\')
        $fullPath = Join-Path $repoRoot $trimmed
        if ((Test-Path -LiteralPath $fullPath -PathType Container) -and (Test-Path -LiteralPath (Join-Path $fullPath '.git'))) {
            Write-Log "Skipped nested git repo: $relPath"
            continue
        }
        $untrackedPaths += $relPath
    } else {
        $hasTrackedChanges = $true
    }
}

# Stage tracked changes and safe untracked files
if ($hasTrackedChanges) {
    & git -C $repoRoot add -u *> $null
}
foreach ($path in $untrackedPaths) {
    & git -C $repoRoot add -- $path *> $null
}

# Commit if anything is staged
& git -C $repoRoot diff --cached --quiet *> $null
$hasStaged = ($LASTEXITCODE -ne 0)

if ($hasStaged) {
    $summary = 'Auto-commit changes'
    if ($null -ne $payload -and -not [string]::IsNullOrWhiteSpace($payload.lastUserInput)) {
        $cleaned = ($payload.lastUserInput -replace '\s+', ' ').Trim()
        if ($cleaned.Length -gt 60) {
            $cleaned = $cleaned.Substring(0, 57).TrimEnd() + '...'
        }
        if (-not [string]::IsNullOrWhiteSpace($cleaned)) {
            $summary = $cleaned
        }
    }

    $commitMsg = "auto: $summary"
    $commitOut = (& git -C $repoRoot commit -m $commitMsg 2>&1) -join "`n"
    if ($LASTEXITCODE -ne 0) {
        Write-Log "Commit failed: $commitOut"
        Exit-Allow
    }
    Write-Log "Committed: $commitMsg"
}

# Push if there are unpushed commits relative to upstream
$aheadCount = (& git -C $repoRoot rev-list --count '@{u}..HEAD' 2>$null)
if ($LASTEXITCODE -eq 0 -and ([int]$aheadCount) -gt 0) {
    $env:GIT_TERMINAL_PROMPT = '0'
    $pushOut = (& git -C $repoRoot push 2>&1) -join "`n"
    if ($LASTEXITCODE -ne 0) {
        Write-Log "Push failed: $pushOut"
    } else {
        Write-Log "Pushed $aheadCount commit(s) to origin."
    }
} else {
    if (-not $hasStaged) {
        Write-Log "No changes to commit or push."
    }
}

Exit-Allow
