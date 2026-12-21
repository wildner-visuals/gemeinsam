import sys
from PIL import Image
fs=sys.argv[2:]; ims=[Image.open(f'shots/{f}.png').convert('RGB') for f in fs]
H=min(1500,max(i.height for i in ims)); W=sum(i.width for i in ims)+12*(len(ims)-1)
o=Image.new('RGB',(W,H),(120,120,120)); x=0
for i in ims: o.paste(i.crop((0,0,i.width,min(H,i.height))),(x,0)); x+=i.width+12
o.save(f'shots/{sys.argv[1]}.png')
