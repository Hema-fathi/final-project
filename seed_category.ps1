$loginBody = @{
    email = 'admin@lms.com'
    password = 'Admin@123456'
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod -Uri 'http://localhost:5193/api/auth/login' -Method Post -Body $loginBody -ContentType 'application/json'
    $token = $loginResponse.data.accessToken
    Write-Host "Got Token: $token"

    $catBody = @{
        name = 'الفنون والعمارة التراثية'
        slug = 'heritage-architecture'
        iconName = 'icon-mosque'
    } | ConvertTo-Json

    $catResponse = Invoke-RestMethod -Uri 'http://localhost:5193/api/categories' -Method Post -Body $catBody -ContentType 'application/json' -Headers @{ Authorization = "Bearer $token" }
    Write-Host "Category created successfully!"
    $catResponse | ConvertTo-Json
} catch {
    Write-Host "Error: $_"
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $reader.ReadToEnd()
    }
}
