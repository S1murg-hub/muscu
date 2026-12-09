# Fabrique la bibliothèque d'exercices de l'appli :
#   - data/exercises.json, à partir de tools/library-fr.json (la liste écrite à la main)
#     et de Free Exercise DB (nom anglais, matériel, catégorie, niveau) ;
#   - une image par exercice dans images/exercises/<id>.jpg (600 px au plus grand côté, JPEG qualité 75).
#
# Lancement : powershell -ExecutionPolicy Bypass -File tools/build-library.ps1
# Options :
#   -Refresh : retélécharge Free Exercise DB (sinon la copie de tools/cache/ est réutilisée)
#
# Une image déjà présente n'est JAMAIS remplacée (ce peut être une photo perso).
# Pour refaire une image : supprimer le fichier, puis relancer le script.

param([switch]$Refresh)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$cacheDir = Join-Path $PSScriptRoot 'cache'
$sourceFile = Join-Path $cacheDir 'exercises.json'
$imagesDir = Join-Path $root 'images/exercises'
$sourceUrl = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json'
$imageBaseUrl = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'
$utf8 = New-Object System.Text.UTF8Encoding($false)   # UTF-8 sans BOM

function Read-JsonFile($path) {
  [System.IO.File]::ReadAllText($path, $utf8) | ConvertFrom-Json
}

# Matériel de Free Exercise DB -> identifiants de l'appli
$equipmentMap = @{
  'barbell' = 'barbell'; 'dumbbell' = 'dumbbell'; 'cable' = 'cable'; 'machine' = 'machine'
  'body only' = 'bodyweight'; 'kettlebells' = 'kettlebell'; 'bands' = 'band'
  'e-z curl bar' = 'ez-bar'; 'exercise ball' = 'swiss-ball'; 'medicine ball' = 'medicine-ball'
  'foam roll' = 'other'; 'other' = 'other'
}
# Muscles de Free Exercise DB -> muscles de l'appli (certains sont découpés plus finement)
$muscleMap = @{
  'abdominals' = @('abs', 'obliques'); 'abductors' = @('abductors'); 'adductors' = @('adductors')
  'biceps' = @('biceps'); 'calves' = @('calves'); 'chest' = @('chest'); 'forearms' = @('forearms')
  'glutes' = @('glutes'); 'hamstrings' = @('hamstrings'); 'lats' = @('lats'); 'lower back' = @('lower-back')
  'middle back' = @('rhomboids'); 'neck' = @('neck'); 'quadriceps' = @('quads')
  'shoulders' = @('front-delts', 'side-delts', 'rear-delts'); 'traps' = @('traps'); 'triceps' = @('triceps')
}
$validEquipment = @('barbell', 'dumbbell', 'cable', 'machine', 'bodyweight', 'kettlebell', 'band', 'ez-bar', 'swiss-ball', 'medicine-ball', 'other')
$validMeasures = @('weight_reps', 'added_weight_reps', 'assisted_reps', 'cardio', 'duration')
$validCardioUnits = @('km', 'steps')

# --- 1. Free Exercise DB -------------------------------------------------------
New-Item -ItemType Directory -Force $cacheDir | Out-Null
if ($Refresh -or -not (Test-Path $sourceFile)) {
  Write-Host 'Téléchargement de Free Exercise DB...'
  Invoke-WebRequest -UseBasicParsing $sourceUrl -OutFile $sourceFile
}
$source = @{}
foreach ($e in (Read-JsonFile $sourceFile)) { $source[$e.id] = $e }
Write-Host "Free Exercise DB : $($source.Count) exercices"

# --- 2. Liste écrite à la main + muscles ---------------------------------------
$library = Read-JsonFile (Join-Path $PSScriptRoot 'library-fr.json')
$musclesData = Read-JsonFile (Join-Path $root 'data/muscles.json')
$muscleIds = @($musclesData.muscles | ForEach-Object { $_.id })

# --- 3. Vérification et assemblage --------------------------------------------
$errors = New-Object System.Collections.Generic.List[string]
$seenIds = @{}
$output = New-Object System.Collections.Generic.List[object]

foreach ($item in $library.exercises) {
  $label = if ($item.id) { $item.id } else { '(sans id)' }
  function Add-Error($msg) { $errors.Add("$label : $msg") }

  if (-not $item.id -or $item.id -notmatch '^[a-z0-9]+(-[a-z0-9]+)*$') { Add-Error 'identifiant manquant ou invalide (minuscules, chiffres et tirets)' }
  elseif ($seenIds.ContainsKey($item.id)) { Add-Error 'identifiant en double' }
  else { $seenIds[$item.id] = $true }

  if (-not $item.nameFr) { Add-Error 'nom français manquant' }

  # Données venant de la source, sauf si la liste les précise
  $src = $null
  if ($item.sourceId) {
    $src = $source[$item.sourceId]
    if (-not $src) { Add-Error "sourceId '$($item.sourceId)' introuvable dans Free Exercise DB"; continue }
  }
  $nameEn = if ($item.nameEn) { $item.nameEn } elseif ($src) { $src.name } else { $null }
  $equipment = if ($item.equipment) { $item.equipment } elseif ($src -and $src.equipment) { $equipmentMap[$src.equipment] } else { 'other' }
  $category = if ($item.category) { $item.category } elseif ($src) { $src.category } else { $null }
  $level = if ($item.level) { $item.level } elseif ($src) { $src.level } else { $null }

  if (-not $nameEn) { Add-Error 'nom anglais manquant (nameEn obligatoire quand sourceId vaut null)' }
  if ($validEquipment -notcontains $equipment) { Add-Error "matériel inconnu '$equipment'" }
  if (-not $category) { Add-Error 'catégorie manquante' }
  if (-not $level) { Add-Error 'niveau manquant' }

  if ($validMeasures -notcontains $item.measure) { Add-Error "type de mesure invalide '$($item.measure)'" }
  if ($item.measure -eq 'cardio' -and $validCardioUnits -notcontains $item.cardioUnit) { Add-Error 'cardioUnit doit valoir km ou steps pour un exercice cardio' }
  if ($item.measure -ne 'cardio' -and $item.cardioUnit) { Add-Error 'cardioUnit seulement pour un exercice cardio' }

  if ($null -eq $item.met -or $item.met -is [string] -or ($item.met -as [double]) -le 0) { Add-Error 'valeur MET manquante ou invalide' }

  $muscles = @($item.muscles)
  if ($muscles.Count -eq 0) { Add-Error 'au moins un muscle obligatoire' }
  $seenMuscles = @{}
  foreach ($m in $muscles) {
    if ($muscleIds -notcontains $m.id) { Add-Error "muscle inconnu '$($m.id)'" }
    if ($seenMuscles.ContainsKey($m.id)) { Add-Error "muscle '$($m.id)' en double" }
    $seenMuscles[$m.id] = $true
    if (-not ($m.percent -is [int]) -or $m.percent -lt 1 -or $m.percent -gt 100) { Add-Error "pourcentage invalide pour '$($m.id)' (entier de 1 à 100)" }
  }
  if ($muscles.Count -gt 0 -and ($muscles | Where-Object { $_.percent -eq 100 }).Count -eq 0) { Add-Error 'le muscle principal doit être à 100' }

  # Règle des muscles :
  #   - tous les muscles de Free Exercise DB (principaux et secondaires) sont repris ;
  #   - le muscle à 100 est un muscle principal de la base ;
  #   - un muscle ajouté (absent de la base) a une justification dans muscleNotes.
  $notes = @{}
  if ($item.muscleNotes) {
    foreach ($p in $item.muscleNotes.PSObject.Properties) { $notes[$p.Name] = [string]$p.Value }
  }
  $conventionId = if ($item.musclesFrom) { $item.musclesFrom } else { $item.sourceId }
  $conv = if ($conventionId) { $source[$conventionId] } else { $null }
  if (-not $conv) { Add-Error 'convention de muscles introuvable : sourceId ou musclesFrom obligatoire' }
  else {
    $allowed = @(@($conv.primaryMuscles) + @($conv.secondaryMuscles) | Where-Object { $_ } | ForEach-Object { $muscleMap[$_] })
    $primary = @(@($conv.primaryMuscles) | Where-Object { $_ } | ForEach-Object { $muscleMap[$_] })
    foreach ($m in $muscles) {
      $added = $allowed -notcontains $m.id
      if ($added -and [string]::IsNullOrWhiteSpace($notes[$m.id])) { Add-Error "muscle '$($m.id)' ajouté sans justification dans muscleNotes" }
      if ($m.percent -eq 100 -and $primary -notcontains $m.id) { Add-Error "'$($m.id)' est à 100 mais n'est pas un muscle principal de $conventionId" }
    }
    foreach ($srcMuscle in @(@($conv.primaryMuscles) + @($conv.secondaryMuscles) | Where-Object { $_ })) {
      $covered = @($muscleMap[$srcMuscle] | Where-Object { $seenMuscles.ContainsKey($_) }).Count -gt 0
      if (-not $covered) { Add-Error "muscle '$srcMuscle' de $conventionId non repris" }
    }
    # Une justification doit porter sur un muscle réellement ajouté
    foreach ($noteId in $notes.Keys) {
      if (-not $seenMuscles.ContainsKey($noteId)) { Add-Error "muscleNotes : '$noteId' n'est pas dans la liste des muscles" }
      elseif ($allowed -contains $noteId) { Add-Error "muscleNotes : '$noteId' vient déjà de la base, pas besoin de justification" }
    }
  }

  if (@($item.instructions).Count -eq 0) { Add-Error 'consignes manquantes' }
  foreach ($field in 'setup', 'tips') {
    $count = @($item.$field | Where-Object { $_ }).Count
    if ($count -lt 2 -or $count -gt 3) { Add-Error "$field : 2 ou 3 phrases attendues ($count trouvée(s))" }
  }

  # Image à télécharger : celle de la source, ou celle empruntée (imageFrom)
  $imageSourceId = if ($item.imageFrom) { $item.imageFrom } else { $item.sourceId }
  if (-not $imageSourceId) { Add-Error 'pas d''image : sourceId ou imageFrom obligatoire' }
  elseif (-not $source[$imageSourceId]) { Add-Error "imageFrom '$imageSourceId' introuvable dans Free Exercise DB" }

  $exercise = [ordered]@{
    id = $item.id
    sourceId = $item.sourceId
    nameFr = $item.nameFr
    nameEn = $nameEn
    equipment = $equipment
    category = $category
    level = $level
    muscles = @($muscles | Sort-Object -Property percent -Descending | ForEach-Object { [ordered]@{ id = $_.id; percent = $_.percent } })
    measure = $item.measure
  }
  if ($item.cardioUnit) { $exercise.cardioUnit = $item.cardioUnit }
  $exercise.met = [double]$item.met
  $exercise.instructions = @($item.instructions)
  $exercise.setup = @($item.setup)
  $exercise.tips = @($item.tips)
  $output.Add([pscustomobject]@{ data = $exercise; imageSourceId = $imageSourceId })
}

if ($errors.Count -gt 0) {
  Write-Host ''
  Write-Host "$($errors.Count) erreur(s), rien n'a été écrit :" -ForegroundColor Red
  $errors | ForEach-Object { Write-Host "  - $_" -ForegroundColor Red }
  exit 1
}

# --- 4. Écriture de data/exercises.json ---------------------------------------
$result = [ordered]@{
  formatVersion = 1
  source = 'Free Exercise DB (github.com/yuhonas/free-exercise-db), domaine public'
  exercises = @($output | ForEach-Object { $_.data })
}
# Écrit en compact (plus léger) : le fichier à lire et à modifier est tools/library-fr.json
$json = $result | ConvertTo-Json -Depth 6 -Compress
# PowerShell 5 remplace l'apostrophe et quelques signes par des codes \uXXXX : on les remet en clair
$json = $json -replace '\\u0027', "'" -replace '\\u0026', '&' -replace '\\u003c', '<' -replace '\\u003e', '>'
[System.IO.File]::WriteAllText((Join-Path $root 'data/exercises.json'), $json + "`n", $utf8)

# --- 5. Images ----------------------------------------------------------------
New-Item -ItemType Directory -Force $imagesDir | Out-Null
$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]75)
$maxSide = 600
$created = 0

foreach ($entry in $output) {
  $target = Join-Path $imagesDir "$($entry.data.id).jpg"
  if (Test-Path $target) { continue }   # jamais de remplacement

  $tmp = Join-Path $cacheDir "$($entry.imageSourceId).jpg"
  if (-not (Test-Path $tmp)) {
    Invoke-WebRequest -UseBasicParsing "$imageBaseUrl$($entry.imageSourceId)/0.jpg" -OutFile $tmp
  }

  $img = [System.Drawing.Image]::FromFile($tmp)
  try {
    # Le plus grand côté fait au plus 600 px (les photos en hauteur restent légères)
    $scale = [Math]::Min([double]1, [double]$maxSide / [Math]::Max($img.Width, $img.Height))
    $width = [int][Math]::Round($img.Width * $scale)
    $height = [int][Math]::Round($img.Height * $scale)
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($img, 0, 0, $width, $height)
    $g.Dispose()
    $bmp.Save($target, $jpegCodec, $encoderParams)
    $bmp.Dispose()
    $created++
  } finally {
    $img.Dispose()
  }
}

# --- 6. Résumé ------------------------------------------------------------------
$ids = @($output | ForEach-Object { $_.data.id })
$imageFiles = @($ids | ForEach-Object { Get-Item (Join-Path $imagesDir "$_.jpg") })
$totalKb = [Math]::Round((($imageFiles | Measure-Object -Property Length -Sum).Sum) / 1KB)
$avgKb = [Math]::Round($totalKb / [Math]::Max(1, $imageFiles.Count))
$jsonKb = [Math]::Round((Get-Item (Join-Path $root 'data/exercises.json')).Length / 1KB, 1)

Write-Host ''
Write-Host 'Bibliothèque prête, aucune erreur.' -ForegroundColor Green
Write-Host "  Exercices          : $($ids.Count)"
Write-Host "  data/exercises.json : $jsonKb Ko"
Write-Host "  Images             : $($imageFiles.Count) ($created nouvelles), $totalKb Ko au total, $avgKb Ko en moyenne"
