from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,sys,json,cv2
p=Path('prints');rows=json.loads((p/'timeline.json').read_text());cv2.setNumThreads(2)
def plate(d):
 w,h=440,184
 sheet=Image.new('RGB',(w*3,(h+19)*len(d)),'#080e17');g=ImageDraw.Draw(sheet)
 for i,(a,b) in enumerate(d):
  for j,q in enumerate((a+1,(a+b)//2,b-2)):
   f=Path('footage/h%04d.jpg'%q)
   if not f.exists():continue
   im=Image.open(f);im.draft('RGB',(875,367));im.thumbnail((w-1,h),Image.Resampling.LANCZOS)
   x=j*w;y=i*(h+19);sheet.paste(im,(x,y))
   g.text((x+4,y+h+1),'%04d   %.2f s'%(q,q/24),fill='#efbd80')
 sheet.save(p/('negative-%02d.jpg'%(d[0][0]//24)),quality=96)
plate(rows[:5]);plate(rows[5:])
if '--test' in sys.argv:
 for a,b in rows:
  metrics=[];last=None
  for i in range(a,b):
   f=Path('footage/h%04d.jpg'%i);x=cv2.imread(str(f),cv2.IMREAD_REDUCED_GRAYSCALE_4)
   assert x.shape==(301,720),(i,x.shape)
   metrics.append([x.mean(),(x>247).mean(),0 if last is None else cv2.absdiff(x,last).mean()]);last=x
  m=np.array(metrics);assert m[:,0].min()>3
  print(a,b,np.round(m.mean(0),3),m[:,2].argmax()+a,round(m[:,2].max(),2))

