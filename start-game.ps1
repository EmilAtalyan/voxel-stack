$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$serverLauncher = Join-Path $projectRoot "start-server-background.ps1"
$gameUrl = "http://127.0.0.1:4173/index.html"

if (-not (Test-Path -LiteralPath $serverLauncher)) {
  throw "Voxel Stack server launcher was not found: $serverLauncher"
}

& $serverLauncher

for ($attempt = 0; $attempt -lt 20; $attempt++) {
  try {
    $response = Invoke-WebRequest -UseBasicParsing $gameUrl -TimeoutSec 2
    if ($response.StatusCode -eq 200) {
      Start-Process $gameUrl
      exit 0
    }
  } catch {
    Start-Sleep -Milliseconds 250
  }
}

throw "Voxel Stack server did not start on port 4173."
