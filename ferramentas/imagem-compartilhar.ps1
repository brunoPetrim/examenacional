# Desenha docs\img\og.png (1200x630), a imagem que aparece ao compartilhar o link. Rodar de novo so se o texto mudar.
Add-Type -AssemblyName System.Drawing
$bmp = New-Object Drawing.Bitmap(1200, 630)
$g = [Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'
$g.TextRenderingHint = 'AntiAliasGridFit'
$g.Clear([Drawing.Color]::FromArgb(20, 64, 140))
$branco = [Drawing.Brushes]::White
$claro = New-Object Drawing.SolidBrush([Drawing.Color]::FromArgb(205, 220, 250))
$caneta = New-Object Drawing.Pen([Drawing.Color]::White, 16)
$g.DrawLines($caneta, [Drawing.Point[]]@((New-Object Drawing.Point(96, 150)), (New-Object Drawing.Point(132, 186)), (New-Object Drawing.Point(204, 108))))
$g.DrawString('Exame Nacional', (New-Object Drawing.Font('Segoe UI', 80, [Drawing.FontStyle]::Bold, [Drawing.GraphicsUnit]::Pixel)), $branco, 80, 230)
$g.DrawString('Simulados do ENEM com as provas oficiais', (New-Object Drawing.Font('Segoe UI', 46, [Drawing.FontStyle]::Regular, [Drawing.GraphicsUnit]::Pixel)), $claro, 86, 360)
$g.DrawString('Gratis e sem cadastro  |  examenacional.com.br'.Replace('Gratis', "Gr$([char]0x00E1)tis"), (New-Object Drawing.Font('Segoe UI', 34, [Drawing.FontStyle]::Regular, [Drawing.GraphicsUnit]::Pixel)), $claro, 88, 500)
$bmp.Save((Join-Path (Split-Path $PSScriptRoot -Parent) 'docs\img\og.png'), [Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
