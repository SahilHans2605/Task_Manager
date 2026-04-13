# Starts React frontend
Set-Location "D:\Chandigarh University\SEM 2\MiniProjects\AIP\frontend"
if (-not (Test-Path "node_modules")) {
  npm install
}
npm run dev
