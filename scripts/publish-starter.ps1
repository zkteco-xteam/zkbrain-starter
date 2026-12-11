# ==============================================================================
# ZKBrain Starter Kit 一键校验并直推同步至独立 GitHub 仓库脚本
# 单一真实来源 (SSOT): e:\zkt_git_project\blink\project_kpm\starter-templates
# 目标公开仓库: https://github.com/zkteco-xteam/zkbrain-starter.git
# ==============================================================================
param(
    [string]$RepoUrl = $(if ($env:STARTER_REPO_URL) { $env:STARTER_REPO_URL } else { "git@github.com:zkteco-xteam/zkbrain-starter.git" }),
    [string]$Branch = "main",
    [string]$CommitMessage = "",
    [switch]$SkipVerify,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$STARTER_ROOT = Split-Path -Parent $PSScriptRoot
$STAGE_DIR = Join-Path ([System.IO.Path]::GetTempPath()) ("zkbrain-starter-sync-" + [System.Guid]::NewGuid().ToString("N").Substring(0, 8))

Write-Host "==============================================================================" -ForegroundColor Cyan
Write-Host "ZKBrain Starter Kit 校验与直推同步 (SSOT -> zkbrain-starter)" -ForegroundColor Yellow
Write-Host "源目录  : $STARTER_ROOT" -ForegroundColor Gray
Write-Host "目标仓库: $RepoUrl ($Branch)" -ForegroundColor Gray
Write-Host "==============================================================================" -ForegroundColor Cyan

if (-not $SkipVerify) {
    Write-Host "`n[1/4] 正在执行全模板自动化校验 (verify_templates.py)..." -ForegroundColor Green
    $verifyScript = Join-Path $PSScriptRoot "verify_templates.py"
    $env:PYTHONIOENCODING = "utf-8"
    python -B $verifyScript
    if ($LASTEXITCODE -ne 0) {
        throw "verify_templates.py 校验失败 (ExitCode=$LASTEXITCODE)，已中止发布。"
    }
} else {
    Write-Host "`n[1/4] 已跳过 verify_templates.py 检查 (-SkipVerify)" -ForegroundColor Yellow
}

# 读取当前主仓短 SHA（优先定位主仓根，避免被历史残留嵌套 .git 干扰）
$monoRoot = Split-Path -Parent (Split-Path -Parent $STARTER_ROOT)
$monoSha = ""
try {
    $monoSha = (git -C $monoRoot rev-parse --short HEAD 2>$null).Trim()
} catch {
    $monoSha = ""
}
if (-not $CommitMessage) {
    if ($monoSha) {
        $CommitMessage = "chore(sync): sync starter-templates from project_kpm ($monoSha)"
    } else {
        $CommitMessage = "chore(sync): sync starter-templates from project_kpm"
    }
}

try {
    Write-Host "`n[2/4] 正在临时目录极速无 Blob 浅克隆目标仓库元数据..." -ForegroundColor Green
    git clone --depth 1 --filter=blob:none --no-checkout --branch $Branch $RepoUrl $STAGE_DIR
    if ($LASTEXITCODE -ne 0) {
        throw "无法克隆目标仓库 $RepoUrl ($Branch)"
    }

    Write-Host "`n[3/4] 正在以镜像方式同步模板文件（跳过本地构建/IDE缓存）..." -ForegroundColor Green

    $excludeFiles = @(
        ".DS_Store",
        "local.properties",
        ".env",
        ".env.local",
        ".flutter-plugins",
        ".flutter-plugins-dependencies",
        "pubspec.lock",
        "GeneratedPluginRegistrant.java",
        "GeneratedPluginRegistrant.m",
        "GeneratedPluginRegistrant.h",
        "Generated.xcconfig",
        "flutter_export_environment.sh"
    )

    $allFiles = Get-ChildItem -Path $STARTER_ROOT -Recurse -File -Force | Where-Object {
        $full = $_.FullName
        $name = $_.Name
        if ($excludeFiles -contains $name) { return $false }
        if ($name -like "*.pyc" -or $name -like "*.iml") { return $false }

        $rel = $full.Substring($STARTER_ROOT.Length).TrimStart('\', '/')
        $parts = $rel -split '[\\/]'
        if ($parts.Length -gt 0 -and $parts[0] -ieq "scripts") { return $false }
        foreach ($d in @(".git", ".gradle", ".kotlin", ".idea", ".vscode", ".hvigor", ".preview", ".sign", "oh_modules", ".cxx", "build", "node_modules", "dist", "obj", "__pycache__", ".dart_tool", "ephemeral")) {
            if ($parts -contains $d) { return $false }
        }
        if ($full.StartsWith((Join-Path $STARTER_ROOT "templates\windows-desktop\csharp\bin"), [System.StringComparison]::OrdinalIgnoreCase)) {
            return $false
        }
        return $true
    }

    foreach ($file in $allFiles) {
        $rel = $file.FullName.Substring($STARTER_ROOT.Length).TrimStart('\', '/')
        $dest = Join-Path $STAGE_DIR $rel
        $destParent = Split-Path -Parent $dest
        if (-not (Test-Path $destParent)) {
            New-Item -ItemType Directory -Path $destParent -Force | Out-Null
        }
        Copy-Item -Path $file.FullName -Destination $dest -Force
    }

    Push-Location $STAGE_DIR
    try {
        # 从空索引离线建树，避免 promisor 触发逐文件回源拉取旧 Blob
        git read-tree --empty
        git add -A
        $winDll = "templates/windows-desktop/bin/x64/zkbrain_sec.dll"
        if (Test-Path $winDll) {
            git add -f $winDll
        }

        $headTree = (git rev-parse "HEAD^{tree}").Trim()
        $newTree = (git write-tree).Trim()
        if ($newTree -eq $headTree) {
            Write-Host "`n目标仓库已是最新状态，无需推送新提交。" -ForegroundColor Cyan
            return
        }

        Write-Host "`n检测到以下同步变更:" -ForegroundColor Yellow
        git diff-tree --name-status -r $headTree $newTree

        if ($DryRun) {
            Write-Host "`n[-DryRun] 演练模式：已完成镜像对比，未执行 commit 与 push。" -ForegroundColor Yellow
            return
        }

        Write-Host "`n[4/4] 正在提交并增量推送至 $Branch 分支..." -ForegroundColor Green
        $headCommit = (git rev-parse HEAD).Trim()
        $newCommit = (git commit-tree $newTree -p $headCommit -m $CommitMessage).Trim()
        if ($LASTEXITCODE -ne 0 -or -not $newCommit) {
            throw "git commit-tree 失败。"
        }
        git update-ref "refs/heads/$Branch" $newCommit
        git push origin $Branch --progress
        if ($LASTEXITCODE -ne 0) {
            throw "git push 失败。"
        }
        $newSha = (git rev-parse --short $newCommit).Trim()
        Write-Host "`n同步完成! zkbrain-starter ($Branch) 已更新至提交: $newSha" -ForegroundColor Cyan
    } finally {
        Pop-Location
    }
} finally {
    if (Test-Path $STAGE_DIR) {
        Remove-Item -Path $STAGE_DIR -Recurse -Force -ErrorAction SilentlyContinue
    }
}
