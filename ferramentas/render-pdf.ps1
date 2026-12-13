# Desenha paginas de um PDF em PNG usando o leitor de PDF do proprio Windows (Windows.Data.Pdf). Nao instala nada.
# Uso:  .\ferramentas\render-pdf.ps1 -Pdf fontes-pdf\2026\x.pdf -Saida fontes-pdf\2026\paginas\d1 [-Paginas 2,3] [-Largura 1100]
# Recorte (uma figura): -Paginas 5 -Recorte x,y,w,h (em pixels da pagina desenhada com a mesma -Largura) -Arquivo figura.png
param(
    [Parameter(Mandatory)][string]$Pdf,
    [Parameter(Mandatory)][string]$Saida,
    [int[]]$Paginas,
    [int]$Largura = 1100,
    [double[]]$Recorte,
    [string]$Arquivo
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]

$asTaskGen = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
$asTaskAcao = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' } | Select-Object -First 1
function Aguardar($op, [Type]$tipo) { $t = $asTaskGen.MakeGenericMethod($tipo).Invoke($null, @($op)); $t.Wait(); $t.Result }
function AguardarAcao($acao) { $t = $asTaskAcao.Invoke($null, @($acao)); $t.Wait() }

$arqPdf = Aguardar ([Windows.Storage.StorageFile]::GetFileFromPathAsync((Resolve-Path $Pdf).Path)) ([Windows.Storage.StorageFile])
$doc = Aguardar ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($arqPdf)) ([Windows.Data.Pdf.PdfDocument])
New-Item -ItemType Directory -Force $Saida | Out-Null
if (-not $Paginas) { $Paginas = 1..$doc.PageCount }

foreach ($n in $Paginas) {
    $pag = $doc.GetPage($n - 1)
    $opc = New-Object Windows.Data.Pdf.PdfPageRenderOptions
    $escala = $Largura / $pag.Size.Width
    if ($Recorte) {
        # SourceRect e dado nas unidades da pagina; o recorte sai com a mesma escala da pagina inteira
        $opc.SourceRect = New-Object Windows.Foundation.Rect(($Recorte[0] / $escala), ($Recorte[1] / $escala), ($Recorte[2] / $escala), ($Recorte[3] / $escala))
        $opc.DestinationWidth = [uint32]$Recorte[2]
        $opc.DestinationHeight = [uint32]$Recorte[3]
        $destino = Join-Path $Saida $Arquivo
    } else {
        $opc.DestinationWidth = [uint32]$Largura
        $destino = Join-Path $Saida ('p{0:d2}.png' -f $n)
    }
    $fluxo = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
    AguardarAcao ($pag.RenderToStreamAsync($fluxo, $opc))
    $entrada = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($fluxo.GetInputStreamAt(0))
    $arquivoSaida = [System.IO.File]::Create((Join-Path (Resolve-Path $Saida).Path (Split-Path $destino -Leaf)))
    $entrada.CopyTo($arquivoSaida)
    $arquivoSaida.Close(); $entrada.Close(); $fluxo.Dispose(); $pag.Dispose()
}
"{0} pagina(s) de {1} -> {2}" -f $Paginas.Count, $doc.PageCount, $Saida
