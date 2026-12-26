# Renders the seamless abstract background loop (original footage, no licence needed).
import numpy as np, subprocess
from PIL import Image, ImageDraw, ImageFilter
W,H,FPS,S=960,540,24,8
rng=np.random.default_rng(7)
N=FPS*S
def cmd(out,args): return subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',*args,out],stdin=subprocess.PIPE)
ps=[cmd('public/media/loop.mp4',['-c:v','libx264','-crf','31','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart']),
    cmd('public/media/loop.webm',['-c:v','libvpx-vp9','-b:v','0','-crf','44','-pix_fmt','yuv420p'])]
stars=rng.random((90,3))
for f in range(N):
    t=f/N; a=2*np.pi*t
    im=Image.new('RGB',(W,H),(8,8,8)); d=ImageDraw.Draw(im)
    for k in range(26):  # flowing ribbon surface
        u=k/25; x=np.linspace(0,W,90)
        y=H*.62+(u-.5)*230+np.sin(x/150+a+u*3.1)*55*(1-u*.4)+np.sin(x/67-2*a+u*5)*18
        c=(int(139-80*u),int(92+38*u),246)
        d.line(list(zip(x,y)),fill=tuple(int(v*(.25+.55*np.sin(np.pi*u))) for v in c),width=1)
    for sx,sy,sp in stars:
        y=(sy-t*(1+int(sp*2)))%1
        d.ellipse([sx*W-1,y*H-1,sx*W+1,y*H+1],fill=(150,140,230))
    glow=im.filter(ImageFilter.GaussianBlur(14))
    out=np.clip(np.asarray(im,np.float32)+np.asarray(glow,np.float32)*1.6,0,255).astype(np.uint8)
    for p in ps: p.stdin.write(out.tobytes())
for p in ps: p.stdin.close(); p.wait()
Image.fromarray(out).save('public/media/poster.jpg',quality=70)
