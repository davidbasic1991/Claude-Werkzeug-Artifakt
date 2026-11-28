import sys,os
from PIL import Image,ImageDraw
d=sys.argv[1]
fs=sorted(f for f in os.listdir(d) if f.endswith('.svg.png'))
W=256;im=Image.new('RGB',(5*W,2*(W+16)),'white');dr=ImageDraw.Draw(im)
for i,f in enumerate(fs[:10]):
    t=Image.open(os.path.join(d,f)).convert('RGBA').resize((W,W));bg=Image.new('RGBA',(W,W),(255,255,255,255));bg.alpha_composite(t)
    x=(i%5)*W;y=(i//5)*(W+16);im.paste(bg.convert('RGB'),(x,y+16));dr.text((x+2,y+2),f[:-8][:40],fill='black')
im.save(os.path.join(d,'_uebersicht.png'))
