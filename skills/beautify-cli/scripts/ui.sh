#!/usr/bin/env bash
# Pretty console output for bash scripts. Source it:  source "$(dirname "$0")/ui.sh"
# Colour rules: green = done, cyan = structure, grey = notes, yellow = warning, red = failure ONLY.
# Colours only on a terminal and when NO_COLOR is unset; the glyphs keep the meaning without them.

if [ -t 1 ] && [ -z "${NO_COLOR:-}" ]; then
  C_GREEN=$'\033[32m'; C_CYAN=$'\033[36m'; C_GREY=$'\033[90m'; C_YELLOW=$'\033[33m'; C_RED=$'\033[31m'; C_WHITE=$'\033[97m'; C_OFF=$'\033[0m'
else
  C_GREEN=; C_CYAN=; C_GREY=; C_YELLOW=; C_RED=; C_WHITE=; C_OFF=
fi
UI_WIDTH=62

# Character count (not bytes) so √ and → pad correctly even in a C locale.
_len() { LC_ALL=C.UTF-8 bash -c 'echo ${#1}' _ "$1"; }

_rep() { local s="" i; for ((i = 0; i < $2; i++)); do s+="$1"; done; printf '%s' "$s"; }

# ui_box <colour> <text colour> line...
ui_box() {
  local color=$1 tcolor=$2; shift 2
  printf '%s╔%s╗%s\n' "$color" "$(_rep ═ $((UI_WIDTH - 2)))" "$C_OFF"
  local l pad
  for l in "$@"; do
    pad=$((UI_WIDTH - 4 - $(_len "$l"))); [ $pad -lt 0 ] && pad=0
    printf '%s║%s %s%s%s%s %s║%s\n' "$color" "$C_OFF" "$tcolor" "$l" "$(_rep ' ' $pad)" "$C_OFF" "$color" "$C_OFF"
  done
  printf '%s╚%s╝%s\n' "$color" "$(_rep ═ $((UI_WIDTH - 2)))" "$C_OFF"
}

ui_banner()  { echo; ui_box "$C_CYAN" "$C_WHITE" "" "  $1" "  $2" ""; echo; }
ui_step()    { printf '\n  %s[%s%s/%s%s%s]%s %s%s%s\n' "$C_GREY" "$C_CYAN" "$1" "$2" "$C_GREY" "" "$C_OFF" "$C_WHITE" "$3" "$C_OFF"; }
ui_ok()      { printf '      %s√%s %s\n' "$C_GREEN" "$C_OFF" "$1"; }
ui_info()    { printf '      %s• %s%s\n' "$C_GREY" "$1" "$C_OFF"; }
ui_warn()    { printf '      %s! %s%s\n' "$C_YELLOW" "$1" "$C_OFF"; }
# The ONLY red.
ui_fail()    { echo; ui_box "$C_RED" "$C_RED" "" "  x  Something went wrong" ""; echo; printf '  %s%s%s\n\n' "$C_RED" "$1" "$C_OFF"; }
# ui_summary "Title" "line" "line"...
ui_summary() { local t=$1; shift; echo; ui_box "$C_GREEN" "$C_WHITE" "" "  √  $t" "" "$@" ""; echo; }
ui_mask()    { local v=$1 keep=${2:-4}; printf '%s%s' "${v:0:keep}" "$(_rep '*' $((${#v} > keep ? ${#v} - keep : 0)))"; }

# Typical skeleton:
#   source "$(dirname "$0")/ui.sh"; set -euo pipefail
#   trap 'ui_fail "Failed at line $LINENO"; ui_info "Fix it, then run: ./run.sh"; exit 1' ERR
#   ui_banner "My tool" "What it does"
#   ui_step 1 2 "Preparing"; ui_ok "Ready"
#   ui_summary "All done" "  Installed → 12 packages"
