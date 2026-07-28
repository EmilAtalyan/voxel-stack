$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$serverScript = Join-Path $projectRoot "outputs\dev-server.js"
$nodePath = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
$healthUrl = "http://127.0.0.1:4173/index.html"

try {
  $response = Invoke-WebRequest -UseBasicParsing $healthUrl -TimeoutSec 2
  if ($response.StatusCode -eq 200) {
    exit 0
  }
} catch {
  # The server is not running yet.
}

if (-not (Test-Path -LiteralPath $serverScript)) {
  throw "Voxel Stack server script was not found: $serverScript"
}

if (-not (Test-Path -LiteralPath $nodePath)) {
  $nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
  if (-not $nodeCommand) {
    throw "Node.js was not found."
  }
  $nodePath = $nodeCommand.Source
}

Start-Process `
  -FilePath $nodePath `
  -ArgumentList @($serverScript) `
  -WorkingDirectory (Join-Path $projectRoot "outputs") `
  -WindowStyle Hidden

