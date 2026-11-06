# Create Pull Request Script
# Usage: .\create-pr.ps1 -Token "your_github_token"

param(
    [Parameter(Mandatory=$true)]
    [string]$Token
)

$headers = @{
    "Authorization" = "token $Token"
    "Accept" = "application/vnd.github.v3+json"
}

$body = @{
    title = "Add keyboard controls and .gitignore"
    head = "k-pop-zombie-driver"
    base = "main"
    body = @"
## Changes
- ✅ Added keyboard controls for desktop driving (Arrow keys for steering, Enter for gas, Space for brake)
- ✅ Added .gitignore file for Node.js/React project
- ✅ Fixed car driving functionality that was previously only working on mobile

## Testing
- Car now responds to keyboard controls on desktop
- Touch controls still work on mobile
- All dependencies properly ignored in git

## Related
Fixes the issue where the car wasn't driving on desktop.
"@
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/repos/d6ewasupervisor-netizen/k-pop-zombie-driver/pulls" -Method Post -Body $body -ContentType "application/json" -Headers $headers
    Write-Host "✅ Pull request created successfully!" -ForegroundColor Green
    Write-Host "PR URL: $($response.html_url)" -ForegroundColor Cyan
    Write-Host "PR Number: #$($response.number)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Error creating pull request: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails.Message) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
}
