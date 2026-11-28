#!/usr/bin/env python3
"""Tile rendered stills. uv run --with pillow python contact_sheet.py video/stills --out review
Open EVERY generated sheet with an image viewer. Creating sheets is not a visual review.
"""
import argparse
import re
from pathlib import Path
from PIL import Image,ImageDraw
p=argparse.ArgumentParser(description=__doc__);p.add_argument('stills',type=Path);p.add_argument('--out',type=Path,default=Path('review'));p.add_argument('--cols',type=int,default=4);p.add_argument('--rows',type=int,default=5)
args=p.parse_args()
if min(args.cols,args.rows)<1:p.error('Use positive grid dimensions')
def key(f):
    m=re.search(r't([\d_]+)',f.stem)
    return float(m[1].replace('_','.')) if m else 0
files=sorted(args.stills.glob('*.png'),key=key)
if not files:p.error('No PNG stills found')
args.out.mkdir(parents=True,exist_ok=True);batch=args.cols*args.rows;tw,th,label=480,270,28
for offset in range(0,len(files),batch):
    group=files[offset:offset+batch];height=((len(group)+args.cols-1)//args.cols)*(th+label)
    sheet=Image.new('RGB',(args.cols*tw,height),'#181310');draw=ImageDraw.Draw(sheet)
    for i,f in enumerate(group):
        x=(i%args.cols)*tw;y=(i//args.cols)*(th+label)
        with Image.open(f) as im:
            im=im.convert('RGB');im.thumbnail((tw,th),Image.Resampling.LANCZOS)
            sheet.paste(im,(x+(tw-im.width)//2,y))
        draw.text((x+10,y+th+6),f.name,fill='#f6efe9')
    target=args.out/f'contact-{offset//batch+1:02}.jpg';sheet.save(target,quality=92);print(target)
