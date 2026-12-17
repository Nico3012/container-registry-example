# Container Registry Example

## Image nach GHCR hochladen

Die folgenden Befehle in PowerShell im Repository-Ordner ausführen. Docker und
die GitHub CLI (`gh`) müssen installiert sein.

### Einmalig anmelden

Mit der GitHub CLI anmelden und den Zugriff zum Veröffentlichen von Paketen
freigeben:

```powershell
gh auth login
gh auth refresh --hostname github.com --scopes write:packages
gh auth token | docker login ghcr.io --username Nico3012 --password-stdin
```

### Bei jeder Änderung bauen und hochladen

Die Versionsnummer bei jedem Release ändern. Der `latest`-Tag wird dabei
ebenfalls auf das neue Image gesetzt.

```powershell
$image = "ghcr.io/nico3012/container-registry-example"
$version = "1.0.1"

docker build -t "${image}:${version}" -t "${image}:latest" .
docker push "${image}:${version}"
docker push "${image}:latest"
```

Das Image ist anschließend unter `ghcr.io/nico3012/container-registry-example`
mit dem Versions-Tag und `latest` verfügbar.
