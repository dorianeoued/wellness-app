param([switch]$Preview)
$ErrorActionPreference = "Stop"
$ProjectDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
$PublicDir  = Join-Path $ProjectDir "public"
$LocalIndex = Join-Path $PublicDir "index.html"
if (Test-Path $LocalIndex) {
    Write-Host "Local files found in public/ - deploying directly."
} elseif (-not (Test-Path (Join-Path $PublicDir ".git"))) {
    Write-Host "Cloning GitHub repo..."
    git clone https://github.com/dorianeoued/wellness-app.git $PublicDir
} else {
    Write-Host "Updating repo..."
    git -C $PublicDir pull origin main
}
if (-not (Get-Command firebase -ErrorAction SilentlyContinue)) {
    Write-Host "Firebase CLI not found. Installing..."
    npm install -g firebase-tools
}
firebase login
Set-Location $ProjectDir
if ($Preview) {
    firebase hosting:channel:deploy preview --expires 7d
} else {
    firebase deploy --only hosting
    $id = (Get-Content .firebaserc | ConvertFrom-Json).projects.default
    Write-Host "Live at: https://$id.web.app"
}