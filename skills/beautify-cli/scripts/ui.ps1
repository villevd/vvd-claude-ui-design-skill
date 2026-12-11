# Pretty console output for Windows PowerShell 5.1 scripts. Dot-source it:
#   . (Join-Path $PSScriptRoot "ui.ps1")
# Colour rules: green = done, cyan = structure, grey = notes, yellow = warning, red = failure ONLY.
# ASCII-only source: glyphs are built from code points so PowerShell 5.1 never misreads this file.
# Plain Write-Host colours work in every Windows console (no ANSI mode needed). NO_COLOR is honoured.
[Console]::OutputEncoding = [Text.Encoding]::UTF8

$script:G = @{
  Tick = [string][char]0x221A; Dot = [string][char]0x2022; Arrow = [string][char]0x2192
  H = [string][char]0x2550; V = [string][char]0x2551
  TL = [string][char]0x2554; TR = [string][char]0x2557; BL = [string][char]0x255A; BR = [string][char]0x255D
}
$script:UiWidth = 62
$script:UiColor = -not $env:NO_COLOR

function Write-C {
  param([string]$Text, [ConsoleColor]$Color = "Gray", [switch]$NoNewline)
  if ($script:UiColor) { Write-Host $Text -ForegroundColor $Color -NoNewline:$NoNewline }
  else { Write-Host $Text -NoNewline:$NoNewline }
}

function Write-Box {
  param([string[]]$Lines, [ConsoleColor]$Color = "Cyan", [ConsoleColor]$TextColor = "White")
  $w = $script:UiWidth
  Write-C ($G.TL + ($G.H * ($w - 2)) + $G.TR) $Color
  foreach ($l in $Lines) {
    $pad = [Math]::Max(0, $w - 4 - $l.Length)
    Write-C ($G.V + " ") $Color -NoNewline
    Write-C ($l + (" " * $pad)) $TextColor -NoNewline
    Write-C (" " + $G.V) $Color
  }
  Write-C ($G.BL + ($G.H * ($w - 2)) + $G.BR) $Color
}

function Write-Banner {
  param([string]$Title, [string]$Subtitle)
  Write-Host ""
  Write-Box -Lines @("", "  $Title", "  $Subtitle", "") -Color Cyan -TextColor White
  Write-Host ""
}

function Write-Step {
  param([int]$N, [int]$Total, [string]$Text)
  Write-Host ""
  Write-C "  [" DarkGray -NoNewline; Write-C "$N/$Total" Cyan -NoNewline; Write-C "] " DarkGray -NoNewline
  Write-C $Text White
}

function Write-Ok   { param([string]$Text) Write-C ("      " + $G.Tick + " ") Green -NoNewline; Write-C $Text Gray }
function Write-Info { param([string]$Text) Write-C ("      " + $G.Dot + " ") DarkCyan -NoNewline; Write-C $Text DarkGray }
function Write-Warn { param([string]$Text) Write-C "      ! " Yellow -NoNewline; Write-C $Text Yellow }

# The ONLY place red is used.
function Write-Fail {
  param([string]$Text)
  Write-Host ""
  Write-Box -Lines @("", "  x  Something went wrong", "") -Color Red -TextColor Red
  Write-Host ""
  Write-C "  $Text" Red
  Write-Host ""
}

# Closing box: -Lines are the facts to show (blank strings add spacing).
function Write-Summary {
  param([string]$Title, [string[]]$Lines)
  Write-Host ""
  Write-Box -Lines (@("", "  $($G.Tick)  $Title", "") + $Lines + @("")) -Color Green -TextColor White
  Write-Host ""
}

# Show a secret without leaking it: abcd****
function Get-Masked { param([string]$Value, [int]$Keep = 4) $Value.Substring(0, [Math]::Min($Keep, $Value.Length)) + ("*" * [Math]::Max(0, $Value.Length - $Keep)) }

<# Typical script skeleton:
. (Join-Path $PSScriptRoot "ui.ps1"); $ErrorActionPreference = "Stop"
Write-Banner "My tool" "What it does"
try {
  Write-Step 1 2 "Preparing"; Write-Ok "Ready"
  Write-Step 2 2 "Installing"; npm install 2>&1 | Out-Null; Write-Ok "Installed"
  Write-Summary "All done" @("  Installed $($G.Arrow) 12 packages")
  exit 0
} catch { Write-Fail $_.Exception.Message; Write-Info "Fix it, then run: .\run.bat"; exit 1 }
#>
