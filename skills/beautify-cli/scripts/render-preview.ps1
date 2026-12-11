# Renders what a script's helper calls print into a PNG with real console colours, so you can LOOK
# at the output without running the script. It dot-sources your ui.ps1, replaces Write-Host with a
# recorder, runs your demo script (a .ps1 that only calls the Write-* helpers with sample data),
# then paints the recorded text onto a bitmap in Consolas.
#   powershell -NoProfile -File render-preview.ps1 -Ui .\ui.ps1 -Demo .\demo.ps1 -Out .\tmp\preview.png
param(
  [Parameter(Mandatory = $true)][string]$Ui,
  [Parameter(Mandatory = $true)][string]$Demo,
  [string]$Out = "preview.png"
)
Add-Type -AssemblyName System.Drawing
$script:segs = New-Object System.Collections.ArrayList
$script:line = New-Object System.Collections.ArrayList

# A function beats the cmdlet of the same name, so every Write-Host in the helpers lands here.
function Write-Host {
  param([Parameter(Position = 0)][object]$Object = "", [ConsoleColor]$ForegroundColor = "Gray", [switch]$NoNewline, [ConsoleColor]$BackgroundColor)
  [void]$script:line.Add(@{ t = [string]$Object; c = [string]$ForegroundColor })
  if (-not $NoNewline) { [void]$script:segs.Add(@($script:line.ToArray())); $script:line = New-Object System.Collections.ArrayList }
}

. $Ui
. $Demo
if ($script:line.Count) { [void]$script:segs.Add(@($script:line.ToArray())) }

# Windows Terminal "Campbell" palette.
$map = @{ Black = "#0c0c0c"; DarkGray = "#767676"; Gray = "#cccccc"; White = "#f2f2f2"; Cyan = "#61d6d6"; DarkCyan = "#3a96dd"; Magenta = "#b4009e"; Green = "#16c60c"; Yellow = "#f9f1a5"; Red = "#e74856"; Blue = "#3b78ff" }
$font = New-Object System.Drawing.Font("Consolas", 15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$fmt = [System.Drawing.StringFormat]::GenericTypographic
$fmt.FormatFlags = $fmt.FormatFlags -bor [System.Drawing.StringFormatFlags]::MeasureTrailingSpaces
$probe = [System.Drawing.Graphics]::FromImage((New-Object System.Drawing.Bitmap 1, 1))
$cw = $probe.MeasureString("MMMMMMMMMM", $font, 9999, $fmt).Width / 10
$lh = 22
$cols = 80
foreach ($l in $script:segs) { $n = 0; foreach ($s in $l) { $n += $s.t.Length }; if ($n + 2 -gt $cols) { $cols = $n + 2 } }
$bmp = New-Object System.Drawing.Bitmap ([int]($cols * $cw)), ([int](($script:segs.Count + 2) * $lh))
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.ColorTranslator]::FromHtml($map.Black))
$g.TextRenderingHint = "ClearTypeGridFit"
$y = $lh / 2
foreach ($l in $script:segs) {
  $x = $cw
  foreach ($s in $l) {
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($map[$s.c]))
    $g.DrawString($s.t, $font, $brush, $x, $y, $fmt)
    $x += $cw * $s.t.Length
  }
  $y += $lh
}
$dir = Split-Path -Parent $Out
if ($dir -and -not (Test-Path $dir)) { New-Item -ItemType Directory -Force $dir | Out-Null }
$bmp.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
Write-Output "Saved $Out"
