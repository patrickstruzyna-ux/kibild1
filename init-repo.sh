#!/bin/bash

# GitHub Repository Initializer Script
# Dieses Skript initialisiert ein neues GitHub-Repository und lädt den Projektordnerinhalt hoch
# Ausgeschlossen werden: .env-Dateien, node_modules-Ordner und alle in .gitignore aufgeführten Dateien

# Farbdefinitionen für bessere Lesbarkeit
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Funktion zur Ausgabe von Nachrichten
print_message() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Funktion zur Überprüfung von Abhängigkeiten
check_dependencies() {
    print_message "Überprüfe Abhängigkeiten..."
    
    if ! command -v git &> /dev/null; then
        print_error "Git ist nicht installiert oder nicht im PATH"
        exit 1
    fi
    
    if ! command -v curl &> /dev/null; then
        print_error "cURL ist nicht installiert oder nicht im PATH"
        exit 1
    fi
    
    print_success "Alle Abhängigkeiten sind erfüllt"
}

# Funktion zur Überprüfung der Umgebungsvariablen
check_env_vars() {
    print_message "Überprüfe Umgebungsvariablen..."
    
    if [ -z "$GITHUB_TOKEN" ]; then
        print_error "GITHUB_TOKEN ist nicht gesetzt"
        print_message "Bitte setzen Sie die Umgebungsvariable:"
        echo "  export GITHUB_TOKEN='ihr_github_token'"
        exit 1
    fi
    
    if [ -z "$GITHUB_USERNAME" ]; then
        print_error "GITHUB_USERNAME ist nicht gesetzt"
        print_message "Bitte setzen Sie die Umgebungsvariable:"
        echo "  export GITHUB_USERNAME='ihr_github_benutzername'"
        exit 1
    fi
    
    # Setze Standardwerte falls nicht gesetzt
    if [ -z "$REPO_NAME" ]; then
        REPO_NAME=$(basename "$PWD")
        print_warning "REPO_NAME nicht gesetzt, verwende standardmäßig den Ordnernamen: $REPO_NAME"
    fi
    
    if [ -z "$PRIVATE_REPO" ]; then
        PRIVATE_REPO="true"
        print_warning "PRIVATE_REPO nicht gesetzt, erstelle standardmäßig ein privates Repository"
    fi
    
    print_success "Umgebungsvariablen sind korrekt gesetzt"
}

# Funktion zur Überprüfung und Aktualisierung der .gitignore-Datei
update_gitignore() {
    print_message "Überprüfe und aktualisiere .gitignore..."
    
    # Erstelle .gitignore falls nicht vorhanden
    if [ ! -f ".gitignore" ]; then
        print_warning ".gitignore nicht gefunden, erstelle neue Datei"
        touch .gitignore
    fi
    
    # Wichtige Einträge, die in der .gitignore vorhanden sein sollten
    required_entries=(
        "node_modules/"
        "bower_components/"
        ".env"
        ".env.local"
        ".env.*.local"
        "npm-debug.log*"
        "yarn-debug.log*"
        "yarn-error.log*"
        "dist/"
        "build/"
        ".vscode/"
        ".idea/"
        "*.swp"
        "*.swo"
    )
    
    # Füge fehlende Einträge hinzu
    for entry in "${required_entries[@]}"; do
        if ! grep -q "^${entry}$" .gitignore && ! grep -q "^${entry}/$" .gitignore; then
            echo "$entry" >> .gitignore
            print_message "Füge '$entry' zur .gitignore hinzu"
        fi
    done
    
    print_success ".gitignore ist aktuell"
}

# Funktion zur Erstellung des GitHub-Repositorys
create_github_repo() {
    print_message "Erstelle GitHub-Repository: $REPO_NAME"
    
    # Setze Standardbeschreibung falls nicht gesetzt
    if [ -z "$REPO_DESCRIPTION" ]; then
        REPO_DESCRIPTION="Repository für $REPO_NAME"
    fi
    
    # Sende Anfrage an die GitHub API
    response=$(curl -s -w "%{http_code}" -H "Authorization: token $GITHUB_TOKEN" \
         -H "Accept: application/vnd.github.v3+json" \
         -d "{\"name\":\"$REPO_NAME\",\"description\":\"$REPO_DESCRIPTION\",\"private\":$PRIVATE_REPO}" \
         https://api.github.com/user/repos)
    
    http_code="${response: -3}"
    
    if [ "$http_code" -eq 201 ]; then
        print_success "GitHub-Repository erfolgreich erstellt"
    elif [ "$http_code" -eq 422 ]; then
        print_error "Repository existiert bereits oder es gibt ein Problem mit den Eingabedaten"
        exit 1
    else
        print_error "Fehler bei der Repository-Erstellung (HTTP $http_code)"
        print_message "Antwort: ${response%???}"
        exit 1
    fi
}

# Funktion zur Initialisierung des lokalen Git-Repositorys
init_local_repo() {
    print_message "Initialisiere lokales Git-Repository..."
    
    # Prüfe ob bereits ein Git-Repository existiert
    if [ -d ".git" ]; then
        print_warning "Git-Repository existiert bereits"
    else
        git init
        if [ $? -ne 0 ]; then
            print_error "Fehler bei der Git-Initialisierung"
            exit 1
        fi
        print_success "Lokales Git-Repository initialisiert"
    fi
}

# Funktion zum Hinzufügen der Dateien und Erstellung des Commits
add_and_commit() {
    print_message "Füge Dateien hinzu und erstelle Commit..."
    
    # Füge alle Dateien hinzu (ausgenommen ignorierte)
    git add .
    if [ $? -ne 0 ]; then
        print_error "Fehler beim Hinzufügen der Dateien"
        exit 1
    fi
    
    # Erstelle den Commit
    git commit -m "Initial commit"
    if [ $? -ne 0 ]; then
        print_error "Fehler bei der Erstellung des Commits"
        exit 1
    fi
    
    print_success "Dateien hinzugefügt und Commit erstellt"
}

# Funktion zum Setzen des Remote-Origin und Pushen
set_remote_and_push() {
    print_message "Setze Remote-Origin und pushe auf GitHub..."
    
    # Setze den Remote-Origin
    git remote add origin "https://github.com/$GITHUB_USERNAME/$REPO_NAME.git" 2>/dev/null || true
    
    # Versuche, den Main-Branch zu erstellen und auszuwählen
    git branch -M main 2>/dev/null || true
    
    # Pushe auf GitHub
    git push -u origin main
    if [ $? -ne 0 ]; then
        print_error "Fehler beim Pushen auf GitHub"
        exit 1
    fi
    
    print_success "Code erfolgreich auf GitHub hochgeladen"
}

# Hauptfunktion
main() {
    print_message "Starte GitHub Repository Initializer..."
    
    # Überprüfe Abhängigkeiten
    check_dependencies
    
    # Überprüfe Umgebungsvariablen
    check_env_vars
    
    # Aktualisiere .gitignore
    update_gitignore
    
    # Erstelle GitHub-Repository
    create_github_repo
    
    # Initialisiere lokales Git-Repository
    init_local_repo
    
    # Füge Dateien hinzu und erstelle Commit
    add_and_commit
    
    # Setze Remote-Origin und pushe
    set_remote_and_push
    
    print_success "GitHub Repository Initializer erfolgreich abgeschlossen!"
    echo "Repository URL: https://github.com/$GITHUB_USERNAME/$REPO_NAME"
}

# Skript ausführen
main "$@"