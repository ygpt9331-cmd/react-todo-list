$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Check if authenticated
$authStatus = gh auth status 2>&1
if ($authStatus -match "not logged into") {
    Write-Host "Authenticating to GitHub..."
    Start-Process -FilePath "cmd.exe" -ArgumentList "/c title GitHub Login && echo Please complete the GitHub login process in your browser or follow the instructions. && gh auth login -w && echo Login successful. You can close this window. && pause" -Wait
}

# Double check auth
$authStatus = gh auth status 2>&1
if ($authStatus -match "not logged into") {
    Write-Host "Authentication failed or was cancelled. Cannot upload to GitHub."
    exit 1
}

# Init git and push
if (-not (Test-Path ".git")) {
    git init
}

git add .
git commit -m "Initial commit of Premium Todo List"

# Attempt to create repo and push. If repo exists, handle gracefully?
# Using gh repo create with --source to initialize from current directory
$repoUrl = gh repo create "react-todo-list" --public --source=. --remote=origin --push 2>&1

if ($LASTEXITCODE -ne 0 -and $repoUrl -match "Name already exists") {
    # If it exists, let's try pushing to it directly or create with a unique name
    $uniqueName = "react-todo-list-" + (Get-Date -Format "yyyyMMdd-HHmmss")
    $repoUrl = gh repo create $uniqueName --public --source=. --remote=origin --push
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "SUCCESS: Uploaded to GitHub!"
    Write-Host $repoUrl
} else {
    Write-Host "Failed to upload to GitHub."
    Write-Host $repoUrl
}
