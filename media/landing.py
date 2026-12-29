"""Browser and title occupy the last nine seconds of the wide master."""
from pathlib import Path
import math,functools
from PIL import Image,ImageDraw,ImageFont
import numpy as np
import cv2 as cv
from pathlib import Path
import os
W,H=2880,1204
folder=Path(__file__).resolve().parents[1]/'prints'
fonts=Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'
cache=functools.lru_cache
# The closing film frame has the same view rectangle as the CSS hand-off.
def ease(t,a,b):
 s=min(1.,max(0.,(t-a)/(b-a)))
 return s*s*s*(10+s*(6*s-15))
def text(d,letters,font,size,x,y,space,fill):
 f=ImageFont.truetype(str(fonts/font),size*2)
 lengths=[f.getlength(ch) for ch in letters]
 cursor=2*x-(sum(lengths)+(len(letters)-1)*space*2)/2
 box=f.getbbox('H' if letters.isascii() else '洪崖洞',anchor='ls')
 for ch,w in zip(letters,lengths):
  d.text((round(cursor),round(y*2-.5*(box[1]+box[3]))),ch,font=f,anchor='ls',fill=fill)
  cursor+=w+space*2
def rgba(pic):
 return cv.cvtColor(np.asarray(pic.resize((pic.width//2,pic.height//2),Image.Resampling.LANCZOS)),cv.COLOR_RGBA2BGRA)
@cache(3)
def title(n):
 im=Image.new('RGBA',(1656,1152))
 d=ImageDraw.Draw(im)
 if n==0:text(d,'洪崖洞','STKAITI.TTF',176,414,196,27,'#f3ede2')
 if n==1:text(d,'A CITY OF LIGHT','BASKVILL.TTF',36,414,338,10.42,'#efbd80')
 if n==2:text(d,'山城，因光而生。','STSONG.TTF',39,427,450,5.5,'#ddd6cc')
 return rgba(im)
@cache(1)
def chrome():
 # Single dark title bar, three recessed window controls, back, forward,
 # address, reload, share, new tab, and tab overview.
 im=Image.new('RGB',(2*W,164),'#202938')
 d=ImageDraw.Draw(im)
 def path(coords,c='#9faaba',w=2.6):
  d.line([(round(x*2),round(y*2))for x,y in coords],fill=c,width=round(w*2),joint='curve')
 def rect(x,y,r,b,rad,fill,outline=None,width=2):
  d.rounded_rectangle([x*2,y*2,r*2,b*2],radius=rad*2,fill=fill,outline=outline,width=width*2)
 for i,c in enumerate(['#d46c5b','#dfa858','#70a08c']):
  x=47+37*i;d.ellipse((x*2-20,62,x*2+20,102),fill=c)
 path([(207,27),(192,41),(207,55)],'#d0d5da',3)
 path([(253,27),(268,41),(253,55)],'#8590a4',3)
 rect(762,15,2118,67,17,'#111a26','#303c4e',1)
 text(d,'洪崖洞.html','STSONG.TTF',27,1440,41,1.78,'#d9dee3')
 d.ellipse([1573,61,1615,103],outline='#9faaba',width=4)
 d.ellipse([1584,61,1604,103],outline='#9faaba',width=3)
 path([(787,41),(807,41)],w=1.8)
 d.arc((4132,59,4178,105),-43,251,fill='#bfccd7',width=5)
 path([(2087,26),(2089,36),(2079,35)],'#bfccd7',2.5)
 path([(2684,38),(2676,38),(2676,57),(2703,57),(2703,38),(2695,38)])
 path([(2689,46),(2689,23),(2680,32),(2689,23),(2698,32)])
 path([(2740,41),(2765,41)]);path([(2752,29),(2752,53)])
 rect(2808,25,2836,49,5,None,'#aab3c4')
 rect(2800,33,2828,57,5,'#202938','#aab3c4')
 path([(0,81),(W,81)],'#435166',1.2)
 return rgba(im)[:,:,:3].copy()
def overlay(dst,im,x,y,alpha):
 if alpha<=0:return
 region=dst[y:y+im.shape[0],x:x+im.shape[1]]
 a=im[:,:,3:4].astype('f')*(alpha/255.)
 region[:]=np.uint8(region*(1-a)+im[:,:,:3]*a+.5)
@cache(1)
def controls():
 im=cv.imdecode(np.frombuffer((folder/'controls.png').read_bytes(),np.uint8),cv.IMREAD_UNCHANGED)
 assert im.shape==(H,W,4) and im[H//2,W//2,3]==0
 result=[]
 for l,t,r,b in ((0,0,910,332),(1920,0,W,303),(0,779,W,H)):
  part=im[t:b,l:r];x,y,w,h=cv.boundingRect(part[:,:,3])
  if w*h:result.append((part[y:y+h,x:x+w],x+l,t+y))
 return result
@cache(1)
def desktop():
 y,x=np.ogrid[:H,:W];q=np.exp(-((x-W*.52)/(W*.542))**2-((y-H*.35)/H*.89)**2)
 bgr=np.float32([16,9,4])+np.float32([20,13,9])*q[:,:,None]
 q=np.exp(-((x-W*.87)/1000)**2-((y-27)/500)**2)
 bgr+=np.float32([8,10,12])*q[:,:,None]
 rng=np.random.default_rng(219)
 return np.uint8(np.clip(bgr+.5+rng.normal(0,.784,(H,W,1)),0,255))
def product(a,t):
 if t<=62.313:return a
 u=ease(t,62.313,65.387)
 on=ease(t,63.457,65.848)
 q=1-.354*u
 cx=W*(.5+.137*u);cy=H*(.5+.022*u)
 x=cx-W*q*.5;y=cy-H*q*.5-82*q
 z=desktop().copy()
 # Subpixel translations during the release keep the edge and letterforms stable.
 for layer,l,top in controls():overlay(a,layer,l,top,on)
 panel=np.concatenate((chrome(),a),axis=0)
 if q<.93:panel=cv.GaussianBlur(panel,(3,3),.49+.112*(.93-q))
 target=cv.warpAffine(panel,np.float64([[q,0,x],[0,q,y]]),(W,H),flags=cv.INTER_CUBIC,borderMode=cv.BORDER_REPLICATE)
 # Signed distance to the browser silhouette, sampled at output resolution.
 dx=np.abs(np.arange(W,dtype='f')+.5-cx);dy=np.abs(np.arange(H,dtype='f')+.5-(cy-41*q))
 r=27*q*u
 a0=dx[None,:]-.5*W*q+r;b0=dy[:,None]-.5*panel.shape[0]*q+r
 dist=np.minimum(np.maximum(a0,b0),0)-r+np.sqrt(np.maximum(0,a0)**2+np.maximum(0,b0)**2)
 over=np.clip(.5-dist,0,1)
 edge=.54*np.clip(1.72+dist,0,1)*over*u
 shadow=1.-u*.65*np.exp(-np.maximum(0,dist)/41.)
 for j,v in enumerate([181,171,165]):
  col=target[:,:,j].astype('f')
  z[:,:,j]=np.uint8((z[:,:,j]*shadow)*(1.-over)+col*over+edge*(v-col)+.5)
 for k,delay in enumerate((0,.229,.498)):
  alpha=ease(t,63.821+delay,65.823+delay)
  if alpha>0:overlay(z,title(k),round(58-10*alpha),round(317+14*(1-alpha)),alpha)
 if t>70.64:z=cv.convertScaleAbs(z,alpha=1-ease(t,70.671,71.964))
 return z
def match(a,b,t):
 # Match the diagonal sweep of the real ribbons of reflected light to the cable fan.
 # Trigger the reveal first in specular fragments, then in the darker troughs.
 u=ease(t,45.026,46.0)
 if u<=0:return a
 if u>=1:return b
 sm=cv.resize(a,(720,301),interpolation=cv.INTER_AREA)
 g=cv.GaussianBlur(cv.cvtColor(sm,cv.COLOR_BGR2GRAY),(17,17),1.87)
 gold=cv.resize(g,(W,H),interpolation=cv.INTER_LINEAR).astype('f')/255.
 y,x=np.ogrid[:H,:W]
 diag=(np.float32(x/W)+np.float32(y/H)*.74)-.87
 f=4*u*(1-u)
 m=np.clip(u+f*(.228*(gold-.202)-.186*diag),0,1)
 for k in range(3):
  a[:,:,k]=np.uint8(a[:,:,k]*(1.-m)+b[:,:,k]*m+.5)
 return a

