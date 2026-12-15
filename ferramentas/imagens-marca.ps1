# Gera as imagens da marca a partir do logo oficial do site (ferramentas\marca\logo.png): logo reduzido, favicon.ico,
# icone 192, apple-touch-icon e a imagem de compartilhamento (og.png). Rodar de novo so se o logo ou o texto mudar.
# Os icones saem do simbolo do logo: o PNG de favicon original tem o desenho com apenas 55 px no meio de um quadro vazio.
# Uso, na raiz:  .\ferramentas\imagens-marca.ps1
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$raiz = Split-Path $PSScriptRoot -Parent
$logo = [Drawing.Bitmap]::FromFile((Join-Path $PSScriptRoot 'marca\logo.png'))

# menor retangulo com desenho (ignora o transparente) entre as colunas 0 e $ate
function Get-Area([Drawing.Bitmap]$img, [int]$ate) {
    $x0 = $img.Width; $y0 = $img.Height; $x1 = 0; $y1 = 0
    for ($y = 0; $y -lt $img.Height; $y++) {
        for ($x = 0; $x -lt $ate; $x++) {
            if ($img.GetPixel($x, $y).A -gt 20) {
                if ($x -lt $x0) { $x0 = $x }; if ($x -gt $x1) { $x1 = $x }
                if ($y -lt $y0) { $y0 = $y }; if ($y -gt $y1) { $y1 = $y }
            }
        }
    }
    New-Object Drawing.Rectangle($x0, $y0, ($x1 - $x0 + 1), ($y1 - $y0 + 1))
}

# desenha a area da origem dentro do retangulo de destino, sem borda escura na reducao
function Copy-Area($g, $origem, $area, [int]$x, [int]$y, [int]$w, [int]$h) {
    $atr = New-Object Drawing.Imaging.ImageAttributes
    $atr.SetWrapMode('TileFlipXY')
    $g.InterpolationMode = 'HighQualityBicubic'
    $g.PixelOffsetMode = 'HighQuality'
    $g.DrawImage($origem, (New-Object Drawing.Rectangle($x, $y, $w, $h)), $area.X, $area.Y, $area.Width, $area.Height, 'Pixel', $atr)
}

function New-Icone([Drawing.Rectangle]$area, [int]$lado, [double]$margem, $fundo) {
    $b = New-Object Drawing.Bitmap($lado, $lado, [Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [Drawing.Graphics]::FromImage($b)
    if ($fundo) { $g.Clear($fundo) }
    $k = $lado * (1 - 2 * $margem) / [Math]::Max($area.Width, $area.Height)
    $w = [int]($area.Width * $k); $h = [int]($area.Height * $k)
    Copy-Area $g $logo $area ([int](($lado - $w) / 2)) ([int](($lado - $h) / 2)) $w $h
    $g.Dispose()
    $b
}

$tudo = Get-Area $logo $logo.Width
$simbolo = Get-Area $logo ([int]($logo.Width * 0.31))

# logo do topo (cerca do dobro da altura em que aparece)
$h = 96; $w = [int]($tudo.Width * $h / $tudo.Height)
$b = New-Object Drawing.Bitmap($w, $h)
$g = [Drawing.Graphics]::FromImage($b)
Copy-Area $g $logo $tudo 0 0 $w $h
$g.Dispose(); $b.Save((Join-Path $raiz 'docs\img\logo.png'), [Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
"logo.png ${w}x$h"

# favicon.ico com varios tamanhos (cada um guardado como PNG)
$tamanhos = 16, 32, 48, 64
$pngs = @()
foreach ($t in $tamanhos) {
    $b = New-Icone $simbolo $t 0.02 $null
    $m = New-Object IO.MemoryStream
    $b.Save($m, [Drawing.Imaging.ImageFormat]::Png)
    $pngs += , $m.ToArray()
    $b.Dispose()
}
$ico = New-Object IO.MemoryStream
$e = New-Object IO.BinaryWriter($ico)
$e.Write([uint16]0); $e.Write([uint16]1); $e.Write([uint16]$tamanhos.Count)
$pos = 6 + 16 * $tamanhos.Count
for ($i = 0; $i -lt $tamanhos.Count; $i++) {
    $e.Write([byte]$tamanhos[$i]); $e.Write([byte]$tamanhos[$i]); $e.Write([byte]0); $e.Write([byte]0)
    $e.Write([uint16]1); $e.Write([uint16]32); $e.Write([uint32]$pngs[$i].Length); $e.Write([uint32]$pos)
    $pos += $pngs[$i].Length
}
foreach ($p in $pngs) { $e.Write([byte[]]$p) }
[IO.File]::WriteAllBytes((Join-Path $raiz 'docs\favicon.ico'), $ico.ToArray())

$b = New-Icone $simbolo 192 0.02 $null; $b.Save((Join-Path $raiz 'docs\img\favicon.png'), [Drawing.Imaging.ImageFormat]::Png); $b.Dispose()
$b = New-Icone $simbolo 180 0.14 ([Drawing.Color]::White); $b.Save((Join-Path $raiz 'docs\img\apple-touch-icon.png'), [Drawing.Imaging.ImageFormat]::Png); $b.Dispose()

# imagem de compartilhamento (WhatsApp, redes)
$b = New-Object Drawing.Bitmap(1200, 630)
$g = [Drawing.Graphics]::FromImage($b)
$g.TextRenderingHint = 'AntiAliasGridFit'
$g.Clear([Drawing.Color]::White)
$w = 700; $h = [int]($tudo.Height * $w / $tudo.Width)
Copy-Area $g $logo $tudo ([int]((1200 - $w) / 2)) 110 $w $h
$centro = New-Object Drawing.StringFormat
$centro.Alignment = 'Center'
$azul = New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb(12, 59, 133))
$cinza = New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb(85, 96, 112))
$g.DrawString('Simulados do ENEM com as provas oficiais', (New-Object Drawing.Font('Segoe UI', 44, [Drawing.FontStyle]::Bold, [Drawing.GraphicsUnit]::Pixel)), $azul, 600, 390, $centro)
$g.DrawString("Gr$([char]0x00E1)tis e sem cadastro  |  examenacional.com.br", (New-Object Drawing.Font('Segoe UI', 32, [Drawing.FontStyle]::Regular, [Drawing.GraphicsUnit]::Pixel)), $cinza, 600, 480, $centro)
$g.FillRectangle($azul, 0, 610, 1200, 20)
$b.Save((Join-Path $raiz 'docs\img\og.png'), [Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $b.Dispose(); $logo.Dispose()
'favicon.ico, favicon.png, apple-touch-icon.png e og.png gerados'
