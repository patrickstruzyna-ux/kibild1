# GitHub Repository Initializer für PowerShell
# Dieses Skript initialisiert ein neues GitHub-Repository und lädt den Projektordnerinhalt hoch
# Ausgeschlossen werden: .env-Dateien, node_modules-Ordner und alle in .gitignore aufgeführten Dateien

# Farbdefinitionen für bessere Lesbarkeit
$RED = "Red"
$GREEN = "Green"
$YELLOW = "Yellow"
$BLUE = "Blue"

# Funktion zur Ausgabe von Nachrichten
function Print-Message {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor $BLUE
}

function Print-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor $GREEN
}

function Print-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor $YELLOW
}

function Print-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor $RED
}

# Funktion zur Überprüfung von Abhängigkeiten
function Check-Dependencies {
    Print-Message "Überprüfe Abhängigkeiten..."
    
    # Prüfe Git
    if (!(Get-Command git -ErrorAction SilentlyContinue)) {
        Print-Error "Git ist nicht installiert oder nicht im PATH"
        exit 1
    }
    
    # Prüfe cURL
    if (!(Get-Command curl -ErrorAction SilentlyContinue)) {
        Print-Error "cURL ist nicht installiert oder nicht im PATH"
        exit 1
    }
    
    Print-Success "Alle Abhängigkeiten sind erfüllt"
}

# Funktion zur Überprüfung der Umgebungsvariablen
function Check-EnvironmentVariables {
    Print-Message "Überprüfe Umgebungsvariablen..."
    
    if ([string]::IsNullOrEmpty($env:GITHUB_TOKEN)) {
        Print-Error "GITHUB_TOKEN ist nicht gesetzt"
        Print-Message "Bitte setzen Sie die Umgebungsvariable:"
        Write-Host "  `$env:GITHUB_TOKEN='ihr_github_token'" -ForegroundColor $BLUE
        exit 1
    }
    
    if ([string]::IsNullOrEmpty($env:GITHUB_USERNAME)) {
        Print-Error "GITHUB_USERNAME ist nicht gesetzt"
        Print-Message "Bitte setzen Sie die Umgebungsvariable:"
        Write-Host "  `$env:GITHUB_USERNAME='ihr_github_benutzername'" -ForegroundColor $BLUE
        exit 1
    }
    
    # Setze Standardwerte falls nicht gesetzt
    if ([string]::IsNullOrEmpty($env:REPO_NAME)) {
        $env:REPO_NAME = Split-Path -Leaf (Get-Location)
        Print-Warning "REPO_NAME nicht gesetzt, verwende standardmäßig den Ordnernamen: $env:REPO_NAME"
    }
    
    if ([string]::IsNullOrEmpty($env:PRIVATE_REPO)) {
        $env:PRIVATE_REPO = "true"
        Print-Warning "PRIVATE_REPO nicht gesetzt, erstelle standardmäßig ein privates Repository"
    }
    
    Print-Success "Umgebungsvariablen sind korrekt gesetzt"
}

# Funktion zur Überprüfung und Aktualisierung der .gitignore-Datei
function Update-GitIgnore {
    Print-Message "Überprüfe und aktualisiere .gitignore..."
    
    # Erstelle .gitignore falls nicht vorhanden
    if (!(Test-Path ".gitignore")) {
        Print-Warning ".gitignore nicht gefunden, erstelle neue Datei"
        New-Item -ItemType File -Path ".gitignore" | Out-Null
    }
    
    # Wichtige Einträge, die in der .gitignore vorhanden sein sollten
    $requiredEntries = @(
        "node_modules/",
        "bower_components/",
        ".env",
        ".env.local",
        ".env.*.local",
        "npm-debug.log*",
        "yarn-debug.log*",
        "yarn-error.log*",
        "dist/",
        "build/",
        ".vscode/",
        ".idea/",
        "*.swp",
        "*.swo"
    )
    
    # Füge fehlende Einträge hinzu
    foreach ($entry in $requiredEntries) {
        $content = Get-Content ".gitignore" -Raw
        if ($content -notmatch "^$entry`$" -and $content -notmatch "^$entry/$") {
            Add-Content ".gitignore" $entry
            Print-Message "Füge '$entry' zur .gitignore hinzu"
        }
    }
    
    Print-Success ".gitignore ist aktuell"
}

# Funktion zur Erstellung des GitHub-Repositorys
function Create-GitHubRepo {
    Print-Message "Erstelle GitHub-Repository: $env:REPO_NAME"
    
    # Setze Standardbeschreibung falls nicht gesetzt
    if ([string]::IsNullOrEmpty($env:REPO_DESCRIPTION)) {
        $repoDescription = "Repository für $env:REPO_NAME"
    } else {
        $repoDescription = $env:REPO_DESCRIPTION
    }
    
    # Bestimme Repository-Sichtbarkeit
    $isPrivate = if ($env:PRIVATE_REPO -eq "false") { $false } else { $true }
    
    # Erstelle JSON-Body
    $body = @{
        "name" = $env:REPO_NAME
        "description" = $repoDescription
        "private" = $isPrivate
    } | ConvertTo-Json
    
    # Sende Anfrage an die GitHub API
    $headers = @{
        "Authorization" = "token $env:GITHUB_TOKEN"
        "Accept" = "application/vnd.github.v3+json"
    }
    
    try {
        $response = Invoke-WebRequest -Uri "https://api.github.com/user/repos" `
            -Method POST -Headers $headers -Body $body
        
        if ($response.StatusCode -eq 201) {
            Print-Success "GitHub-Repository erfolgreich erstellt"
        }
    }
    catch {
        if ($_.Exception.Response.StatusCode -eq 422) {
            Print-Error "Repository existiert bereits oder es gibt ein Problem mit den Eingabedaten"
            exit 1
        } else {
            Print-Error "Fehler bei der Repository-Erstellung"
            Print-Message "Fehlermeldung: $($_.Exception.Message)"
            exit 1
        }
    }
}

# Funktion zur Initialisierung des lokalen Git-Repositorys
function Initialize-LocalRepo {
    Print-Message "Initialisiere lokales Git-Repository..."
    
    # Prüfe ob bereits ein Git-Repository existiert
    if (Test-Path ".git") {
        Print-Warning "Git-Repository existiert bereits"
    } else {
        git init
        if ($LASTEXITCODE -ne 0) {
            Print-Error "Fehler bei der Git-Initialisierung"
            exit 1
        }
        Print-Success "Lokales Git-Repository initialisiert"
    }
}

# Funktion zum Hinzufügen der Dateien und Erstellung des Commits
function Add-And-Commit {
    Print-Message "Füge Dateien hinzu und erstelle Commit..."
    
    # Füge alle Dateien hinzu (ausgenommen ignorierte)
    git add .
    if ($LASTEXITCODE -ne 0) {
        Print-Error "Fehler beim Hinzufügen der Dateien"
        exit 1
    }
    
    # Erstelle den Commit
    git commit -m "Initial commit"
    if ($LASTEXITCODE -ne 0) {
        Print-Error "Fehler bei der Erstellung des Commits"
        exit 1
    }
    
    Print-Success "Dateien hinzugefügt und Commit erstellt"
}

# Funktion zum Setzen des Remote-Origin und Pushen
function Set-Remote-And-Push {
    Print-Message "Setze Remote-Origin und pushe auf GitHub..."
    
    # Entferne vorhandenen Remote-Origin falls vorhanden
    git remote remove origin 2>$null
    
    # Setze den Remote-Origin
    git remote add origin "https://$env:GITHUB_USERNAME:$env:GITHUB_TOKEN@github.com/$env:GITHUB_USERNAME/$env:REPO_NAME.git"
    
    # Versuche, den Main-Branch zu erstellen und auszuwählen
    git branch -M main 2>$null
    
    # Pushe auf GitHub
    git push -u origin main
    if ($LASTEXITCODE -ne 0) {
        Print-Error "Fehler beim Pushen auf GitHub"
        exit 1
    }
    
    Print-Success "Code erfolgreich auf GitHub hochgeladen"
}

# Hauptfunktion
function Main {
    Print-Message "Starte GitHub Repository Initializer..."
    
    # Überprüfe Abhängigkeiten
    Check-Dependencies
    
    # Überprüfe Umgebungsvariablen
    Check-EnvironmentVariables
    
    # Aktualisiere .gitignore
    Update-GitIgnore
    
    # Erstelle GitHub-Repository
    Create-GitHubRepo
    
    # Initialisiere lokales Git-Repository
    Initialize-LocalRepo
    
    # Füge Dateien hinzu und erstelle Commit
    Add-And-Commit
    
    # Setze Remote-Origin und pushe
    Set-Remote-And-Push
    
    Print-Success "GitHub Repository Initializer erfolgreich abgeschlossen!"
    Write-Host "Repository URL: https://github.com/$env:GITHUB_USERNAME/$env:REPO_NAME" -ForegroundColor $GREEN
}

# Skript ausführen
Main