#!/bin/zsh
# Captures one page at several hashes and one width. Usage: shots.sh <page.html> <out.png> <width> <height> <hash>...
page=$1; out=$2; w=$3; h=$4; shift 4; tmp=$(mktemp -d); i=0
for s in "$@"; do i=$((i+1)); perl -e 'alarm 40; exec @ARGV' "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir=$tmp/c$i --hide-scrollbars --window-size=$w,$h --virtual-time-budget=1500 --screenshot=$tmp/$i.png "file://$page#$s" >/dev/null 2>&1 & done; wait
python3 -c "
import sys
from PIL import Image
n,w,h=map(int,sys.argv[2:5]);c=1 if w>600 else 4;o=Image.new('RGB',(c*(w+12),-(-n//c)*(h+12)),'black')
for i in range(n): o.paste(Image.open(f'{sys.argv[1]}/{i+1}.png').convert('RGB').crop((0,0,w,h)),(i%c*(w+12),i//c*(h+12)))
o.save(sys.argv[5])" $tmp $i $w $h $out
