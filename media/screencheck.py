"""Read back the complete mux and report excursions separately from edit points."""
from pathlib import Path
import sys,json,subprocess as sp,wave
import numpy as np,cv2 as cv
from finish import W,H,fps,end,stops,ff,folder,frame,raster
src=Path(sys.argv[1]).resolve()
p=sp.Popen([ff,'-nostdin','-v','error','-xerror','-i',str(src),'-an','-filter_threads','3','-vf','scale=720:301:flags=area:in_color_matrix=bt709:in_range=tv:out_range=full,format=bgr24','-f','rawvideo','-'],stdout=sp.PIPE)
candidates=[39,98,206,337,473,562,628,734,875,1087,1140,1320,1485,1552,1632]
sheet=np.zeros((5*173,3*394,3),np.uint8)
L=[];delta=[];impulse=[];check=[];old=pre=None
cuts=set(int(t*fps) for t in stops)
i=0
while True:
 raw=p.stdout.read(720*301*3)
 if not raw:break
 a=np.frombuffer(raw,np.uint8).reshape(301,720,3)
 y=cv.cvtColor(a,cv.COLOR_BGR2GRAY)
 L.append(float(y.mean()))
 if i in candidates:
  shot=candidates.index(i)
  expected=cv.resize(frame(i),(720,301),interpolation=cv.INTER_AREA)
  check.append((i,round(float(cv.absdiff(a,expected).mean()),3)))
  col=shot%3*394;top=shot//3*173
  sheet[top:top+164,col:col+392]=cv.resize(a,(392,164),interpolation=cv.INTER_AREA)
 if i and i not in cuts:delta.append((i,abs(L[i]-L[i-1])))
 if i>1 and i not in cuts and (i-1) not in cuts:
  head=old.astype(np.int16)-pre;tail=old.astype(np.int16)-y
  rev=((head>72)&(tail>72))|((head< -72)&(tail< -72))
  impulse.append((i-1,float(np.mean(rev))))
 pre=old;old=y;i+=1
assert p.wait()==0 and i==1728
audio=np.frombuffer(sp.check_output([ff,'-v','error','-xerror','-i',str(src),'-vn','-ac','2','-ar','48000','-f','f32le','-']),dtype='<f4').reshape(-1,2)
assert abs(len(audio)-72*48000)<=1024 and np.max(abs(audio))<=1
db=lambda x:round(float(20*np.log10(max(1e-9,np.max(abs(x))))),2)
def ranked(ls):
 return [(int(k),round(k/24,4),round(v,6)) for k,v in sorted(ls,key=lambda v:v[1],reverse=True)[:8]]
q=dict(frames=i,samples=len(audio),peakDB=db(audio),tailDB=db(audio[-1200:]),first=L[0],last=L[-1],unexpectedBlack=[k for k,v in enumerate(L) if 48<=k<1692 and v<4],meanJump=ranked(delta),reversal=ranked(impulse),sampleError=check)
(folder/'verify.json').write_text(json.dumps(q,indent=2))
raster(folder/'screening.jpg',sheet)
print('frames, samples, peak dB, last dB',i,len(audio),q['peakDB'],q['tailDB'])
print('inside shots: max mean jump, reversal, still error',q['meanJump'][0],q['reversal'][0],max(j for k,j in check))
assert not q['unexpectedBlack'] and q['first']<1.1 and q['last']<1.1
assert max(b for _,b in check)<6.

