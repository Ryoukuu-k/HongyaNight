"""Instrumental 72-second score and river ambience, 48 kHz stereo throughout.
All sounds are edited from the original takes in the supplied sound directory."""
from pathlib import Path
from fractions import Fraction
import json,sys,wave,subprocess
import numpy as np
from scipy import signal
import imageio_ffmpeg
root=Path(__file__).resolve().parents[1]
SR=48000
N=72*SR
def volume(d):
 return 10**(d/20)
def sample(t):return round(t*SR)
def wave_data(path):
 with wave.open(str(path),'rb') as f:
  assert f.getnchannels()==2 and f.getframerate()==SR and f.getsampwidth()==2
  return np.frombuffer(f.readframes(f.getnframes()),'<i2').astype('f').reshape(-1,2)/32768.
def eq(x,hz,mode):
 return signal.sosfilt(signal.butter(2,hz,btype=mode,fs=SR,output='sos'),x,axis=0).astype('f')
def level(x):
 return round(float(20*np.log10(max(1e-9,np.sqrt(np.mean(x*x))))),1)
def assemble(directory,output):
 def get(s):
  file=directory/(s+'.wav')
  if not file.exists():file=root/'sound'/(s+'.wav')
  return wave_data(file)
 orchard=eq(get('nocturne'),29,'highpass')
 strings=eq(get('cello'),37,'highpass')
 waves=eq(get('river'),59,'highpass')
 falls=eq(get('mist'),60,'highpass')
 piano=get('nocturne')
 out=np.zeros((N,2),'f')
 def play(source,first,last,entry,points,transposition=0):
  x=source[sample(first):sample(last)].copy()
  if transposition:
   ratio=Fraction(2**(-transposition/12)).limit_denominator(4096)
   x=signal.resample_poly(x,ratio.numerator,ratio.denominator,axis=0)
  start=sample(entry)
  x=x[:N-start]
  mult=np.zeros(len(x),'f')
  for (a,u),(b,v) in zip(points,points[1:]):
   i=max(0,sample(a-entry));j=min(len(x),sample(b-entry))
   if j<=i:continue
   frac=(np.arange(i,j,dtype='f')-sample(a-entry))/sample(b-a)
   s=.5-.5*np.cos(np.pi*frac)
   mult[i:j]=volume(u)*(1-s)+volume(v)*s
  out[start:start+len(x)]+=x*mult[:,None]
 # Piano strike, an answering harmonic and the first chamber swell.
 play(orchard,0,7.06,0,[(0,-100),(.175,.34),(4.06,1.43),(6.25,.3),(7,-100)])
 play(piano,6.947,14.6,3.887,[(3.887,-100),(4.086,3.35),(6.34,4.04),(9.758,-100)])
 play(orchard,15.28,31.50,6.319,[(6.319,-100),(7.112,1.96),(9.23,9.41),(12.467,13.5),(14.811,8.379),(16.7,7.41),(18.017,5.26),(22.46,-100)])
 # Pitch-match the original felt piano and cello phrase to the string cue.
 play(strings,0,28.5,17.815,[(17.815,-100),(18.13,9.625),(25.363,9.28),(28.672,5.27),(30.33,4.661),(34.68,5.329),(38.9,3.75),(42.76,-100)],2)
 # Water, silver harmonics, the deck and the fan of stays.
 play(orchard,30.358,65,33.358,[(33.358,-100),(36,9.327),(41,13.597),(44.47,13.52),(46.655,8.79),(50.801,8.573),(53.391,4.46),(54.989,1.89),(57.34,-.84),(59.351,-1.42),(60.605,-.11),(63.021,1.36),(67.852,-100)])
 play(piano,6.939,14.48,63.625,[(63.625,-100),(63.914,4.98),(65.231,4.331),(68.345,1.097),(71.09,-100)])
 # Quiet physical ambience: crossfade an offset copy of the water bed.
 play(waves,0,57.885,0,[(0,-100),(2.367,14.84),(7,15.519),(15.59,16.721),(23,12),(29,15.347),(33.197,23.99),(37.847,22.957),(42.87,22.15),(45.35,24.61),(47.439,15.8),(54.796,13.451),(57.64,-100)])
 play(waves,11.758,34.94,49.949,[(49.949,-100),(55,10.416),(61.726,17.86),(66.811,16.681),(71.719,-100)])
 play(falls,0,10.96,25.972,[(25.972,-100),(27.681,8.46),(28.817,13.77),(30.891,15.969),(32.03,13.993),(34.567,-6.755),(36.763,-100)])
 # Symmetric short fades prevent clicks at the boundaries.
 out*=volume(1.43)
 peak=abs(out).max()
 if peak>.863:out*=.863/peak
 out=out.astype('<f4')
 output.parent.mkdir(parents=True,exist_ok=True)
 subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_s24le',str(output)],input=out.tobytes(),check=True)
 print('samples',len(out),'peak',round(float(abs(out).max()),4),'levels',[level(out[sample(a):sample(b)]) for a,b in [(0,7),(7,18),(18,32),(32,43),(43,57),(57,63),(63,72)]])
if __name__=='__main__':
 assemble(Path(sys.argv[1]) if len(sys.argv)>1 else root/'sound',root/'prints'/'music.wav')
