# Petit serveur web local pour tester l'appli sur le PC : http://localhost:8080
# Lancement : powershell -ExecutionPolicy Bypass -File tools/serve.ps1
# Arrêt : Ctrl+C. Ce fichier ne sert qu'aux tests, il n'est pas utilisé par l'appli.

param([int]$Port = 8080)

$root = Split-Path -Parent $PSScriptRoot
$types = @{
  '.html' = 'text/html; charset=utf-8'
  '.js' = 'text/javascript; charset=utf-8'
  '.css' = 'text/css; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.png' = 'image/png'
  '.webp' = 'image/webp'
  '.jpg' = 'image/jpeg'
  '.svg' = 'image/svg+xml'
  '.mp3' = 'audio/mpeg'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Serveur de test disponible sur http://localhost:$Port (dossier : $root)"

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $response = $context.Response
    # Une demande qui échoue ne doit pas arrêter le serveur
    try {
      $path = [System.Uri]::UnescapeDataString($context.Request.Url.AbsolutePath).TrimStart('/')
      if ($path -eq '') { $path = 'index.html' }
      $file = [System.IO.Path]::GetFullPath((Join-Path $root $path))

      # Refuse tout fichier hors du dossier du projet
      if ($file.StartsWith($root) -and (Test-Path $file -PathType Leaf)) {
        $ext = [System.IO.Path]::GetExtension($file).ToLower()
        $response.ContentType = if ($types.ContainsKey($ext)) { $types[$ext] } else { 'application/octet-stream' }
        $response.Headers.Add('Cache-Control', 'no-cache')
        $bytes = [System.IO.File]::ReadAllBytes($file)
        $response.ContentLength64 = $bytes.Length
        # Une demande HEAD veut seulement les en-têtes, pas le contenu
        if ($context.Request.HttpMethod -ne 'HEAD') {
          $response.OutputStream.Write($bytes, 0, $bytes.Length)
        }
      } else {
        $response.StatusCode = 404
      }
      Write-Host "$($response.StatusCode) /$path"
    } catch {
      Write-Host "Erreur sur /$path : $($_.Exception.Message)"
    } finally {
      $response.Close()
    }
  }
} finally {
  $listener.Stop()
}
