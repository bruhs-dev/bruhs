#!/bin/zsh
# A picture of many places at once, each at its own size, from a page build.ts made.
# Usage: sheet.sh <page.html> <out.png> <holiday, or plain> <width>x<height> <across> <down> <"durian 1,longan 0", or all>
page=${1:A}; w=${4%x*}; h=${4#*x}; tmp=$(mktemp -d)
perl -e 'alarm 90; exec @ARGV' "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir=$tmp --hide-scrollbars --force-device-scale-factor=1 --window-size=$(((w+6)*$5)),$(((h+6)*$6)) --virtual-time-budget=20000 --screenshot=$2 "file://$page#sheet/$3/$4/${7// /%20}" >/dev/null 2>&1
rm -rf $tmp
