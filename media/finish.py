"""72 s Hongya Cave. Deterministic sRGB timing, typography and H.264 print.
Run from the source root. Input is the full 24 fps WebGL exposure sequence."""
import sys,os,json,math,subprocess as sp,functools
from pathlib import Path
import cv2 as cv, numpy as np,imageio_ffmpeg
from PIL import Image,ImageFont,ImageDraw
base=Path(__file__).resolve().parents[1];folder=base/'prints';neg=base/'footage'
ff=imageio_ffmpeg.get_ffmpeg_exe()
W,H=2880,1204
fps=24;end=72*fps
stops=[0,7,18,22,25,28,32,43,46,51,72]
fonts=Path(os.environ.get('WINDIR','C:/Windows'))/'Fonts'
cache=functools.lru_cache
cv.setNumThreads(5)
def ramp(t,a,b):
 u=min(1,max(0,(t-a)/(b-a)))
 return u*u*(3.-2.*u)
def raster(name,a):
 name.write_bytes(cv.imencode('.jpg',a,[cv.IMWRITE_JPEG_QUALITY,97])[1].tobytes())
def read(j):
 a=cv.imdecode(np.frombuffer((neg/f'h{j:04d}.jpg').read_bytes(),np.uint8),cv.IMREAD_COLOR)
 if a is None or a.shape!=(H,W,3):raise RuntimeError(j)
 return a
@cache(12)
def curve(i):
 p=[0,6,14,27,45,72,113,149,190,225,246,255]
 if i==9:
  y=[1,4,10,23,43,79,137,176,210,234,245,249]
 elif i in [1,2,5,6]:
  y=[1.5,5,13,28,47,80,127,164,205,233,246,250]
 elif i in (7,8):
  y=[1,4,11,25,47,79,127,162,202,233,245,249]
 elif i==4:
  y=[1,5,14,26,45,69,105,143,191,227,242,248]
 else:
  y=[1,5,13,26,47,77,123,161,199,231,245,249]
 # The response has a warm shoulder and a midnight-blue toe.
 v=np.float32([3,3,3,4,5,5,6,6,5,3,0,-1])*(.72 if i==9 else 1.0)
 lut=np.stack([np.interp(np.arange(256),p,q) for q in [np.float32(y)+v,np.float32(y)+v*.353,y]],1)
 return np.uint8(np.clip(lut+.5,0,255)).reshape(256,1,3)
@cache(12)
def matrix(i):
 sat=[.894,1.015,.932,.901,.879,1.014,1.047,1.025,1.043,1.077][i]
 M=np.float32(np.eye(3)*sat+(1.-sat)*np.array([.089,.66,.251])[None,:])
 if i in (0,2,3,4):
  M[0,1]+=.042
  M[0,2]+=.011
 if i==9:M[1,2]+=.029
 return M
def timed(a,i,t):
 # Avoid oversharpening the high-contrast cables at the scale of the display.
 a=cv.LUT(a,curve(i))
 a=cv.transform(a,matrix(i))
 m=[.266,.148,.155,.218,.138,.173,.142,.103,.082,.138][i]
 sm=cv.GaussianBlur(a,(7,7),1.189)
 a=cv.addWeighted(a,1.+m,sm,-m,0)
 if t<1.115:
  b=ramp(t,.041,1.114);v=ramp(t,.013,.968)
  # Let the lights appear before the dark wood. Fade in scene exposure,
  # retaining the geometry of the luminous roof edge throughout.
  z=1.+.969*(1.-b)
  r=np.arange(256)/255.
  a=cv.LUT(a,np.uint8(.5+255*v*np.power(r,z)))
 return a
from landing import product,match
def frame(j):
 t=(j+.5)/fps
 a=timed(read(j),np.searchsorted(stops,t,side='right')-1,t)
 if 45<t<46:
  b=cv.imdecode(np.frombuffer((neg/f'r{j:04d}.jpg').read_bytes(),np.uint8),cv.IMREAD_COLOR)
  a=match(a,timed(b,8,t),t)
 if t>62:a=product(a,t)
 return a
def preview():
 for j in [1512,1536,1551,1632]:
  a=frame(j)
  raster(folder/f'heading{j}.jpg',cv.resize(a,(1306,546),interpolation=cv.INTER_AREA))
def writeMaster(dest):
 if dest.exists():raise FileExistsError(dest)
 cmd=[ff,'-v','error','-nostdin','-n','-f','rawvideo','-pixel_format','bgr24','-video_size',f'{W}x{H}','-framerate','24','-i','-',
 '-i',str(folder/'music.wav'),'-map','0:v:0','-map','1:a:0','-t','72','-filter_threads','4',
 '-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=bicubic+accurate_rnd+full_chroma_int,format=yuv420p',
 '-c:v','libx264','-preset','slow','-threads','8','-tune','film','-crf','16.0','-maxrate','33M','-bufsize','72M','-g','48',
 '-color_primaries','bt709','-colorspace','bt709','-color_trc','iec61966-2-1','-c:a','aac','-b:a','288k','-ar','48000','-ac','2',
 '-metadata','title=洪崖洞 · A CITY OF LIGHT','-metadata','comment=重庆 · 嘉陵江','-movflags','+faststart',str(dest)]
 p=sp.Popen(cmd,stdin=sp.PIPE)
 try:
  for j in range(end):
   a=frame(j)
   p.stdin.write(memoryview(a))
   if j==1632:raster(folder/'cover.jpg',a)
   if j%96==0:print(j,flush=True)
 finally:
  p.stdin.close();rc=p.wait()
 if rc:raise RuntimeError(rc)
 print(dest.name,dest.stat().st_size)
if __name__=='__main__':
 if '--titles' in sys.argv:preview()
 else:writeMaster(Path(sys.argv[1]) if len(sys.argv)>1 else base/'Hongya-72.mp4')

