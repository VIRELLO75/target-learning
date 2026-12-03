$ErrorActionPreference = 'Stop'

$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$nodeExe = 'C:\Program Files\nodejs\node.exe'
$viteJs = Join-Path $projectDir 'node_modules\vite\bin\vite.js'
$outputLog = Join-Path $projectDir 'vite-output.log'
$errorLog = Join-Path $projectDir 'vite-error.log'

Set-Location $projectDir

$portListeners = Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue
foreach ($listener in $portListeners) {
  $process = Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue
  if ($process -and $process.ProcessName -eq 'node') {
    Stop-Process -Id $listener.OwningProcess -Force -ErrorAction SilentlyContinue
  }
}

Start-Process -FilePath $nodeExe -ArgumentList "`"$viteJs`"", '--host', '0.0.0.0' -WorkingDirectory $projectDir -WindowStyle Hidden -RedirectStandardOutput $outputLog -RedirectStandardError $errorLog

Start-Sleep -Milliseconds 1200
$health = Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue
if (-not $health) {
  throw "Target Learning server failed to start on port 5173. Check $errorLog"
}
