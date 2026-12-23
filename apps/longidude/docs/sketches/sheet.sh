#!/bin/zsh
# Captures a page at several moments side by side. Usage: sheet.sh <page.html> <out.png> <hash>...
page=$1; out=$2; shift 2; tmp=$(mktemp -d); i=0
for h in "$@"; do i=$((i+1)); perl -e 'alarm 40; exec @ARGV' "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir=$tmp/c$i --force-prefers-reduced-motion --hide-scrollbars --window-size=744,2060 --virtual-time-budget=1500 --screenshot=$tmp/$i.png "file://$page#$h" >/dev/null 2>&1 & done; wait
python3 -c "
import sys
from PIL import Image
n=int(sys.argv[2]);o=Image.new('RGB',((n+1)*360,2060),'black')
for i in range(n): o.paste(Image.open(f'{sys.argv[1]}/{i+1}.png').convert('RGB').crop((0,0,360,2060)),(i*360,0))
o.paste(Image.open(f'{sys.argv[1]}/1.png').convert('RGB').crop((370,0,730,2060)),(n*360,0));o.save(sys.argv[3])" $tmp $i $out
