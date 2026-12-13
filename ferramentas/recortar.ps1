# Recorta as figuras listadas em <pasta>\recortes.json (gerado por gerar.mjs) e salva em docs\img\<ano>.
# Uso, na raiz do projeto:  .\ferramentas\recortar.ps1 -Ano 2026
param([Parameter(Mandatory)][string]$Ano)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$raiz = Split-Path $PSScriptRoot -Parent
$pdfs = Join-Path $raiz "fontes-pdf\$Ano"
$destino = Join-Path $raiz "docs\img\$Ano"
New-Item -ItemType Directory -Force $destino | Out-Null
$lista = [IO.File]::ReadAllText((Join-Path $pdfs 'recortes.json'), [Text.Encoding]::UTF8) | ConvertFrom-Json
$conf = [IO.File]::ReadAllText((Join-Path $raiz "conteudo\$Ano\fontes.json"), [Text.Encoding]::UTF8) | ConvertFrom-Json

# páginas em alta resolução (só as que têm figura)
foreach ($cad in $conf.cadernos) {
    $paginas = @($lista | Where-Object { $_.dia -eq $cad.dia } | ForEach-Object { $_.pagina } | Sort-Object -Unique)
    if ($paginas.Count) {
        & "$PSScriptRoot\render-pdf.ps1" -Pdf (Join-Path $pdfs $cad.prova) -Saida (Join-Path $pdfs "paginas\alta-d$($cad.dia)") -Paginas $paginas -Largura 1600 | Out-Null
    }
}

$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$qualidade = New-Object Drawing.Imaging.EncoderParameters(1)
$qualidade.Param[0] = New-Object Drawing.Imaging.EncoderParameter([Drawing.Imaging.Encoder]::Quality, [long]86)
$abertas = @{}
foreach ($r in $lista) {
    $arq = Join-Path $pdfs ('paginas\alta-d{0}\p{1:d2}.png' -f $r.dia, $r.pagina)
    if (-not $abertas[$arq]) { $abertas[$arq] = [Drawing.Bitmap]::FromFile($arq) }
    $pag = $abertas[$arq]
    $k = $pag.Width / 1375.0
    $ret = New-Object Drawing.Rectangle([int]($r.rect[0] * $k), [int]($r.rect[1] * $k), [int]($r.rect[2] * $k), [int]($r.rect[3] * $k))
    $ret.Intersect((New-Object Drawing.Rectangle(0, 0, $pag.Width, $pag.Height)))
    $corte = $pag.Clone($ret, [Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $corte.Save((Join-Path $destino $r.arquivo), $jpeg, $qualidade)
    $corte.Dispose()
}
$abertas.Values | ForEach-Object { $_.Dispose() }
"{0} figuras em {1}" -f $lista.Count, $destino
