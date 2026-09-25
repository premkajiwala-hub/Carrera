#!/usr/bin/env python3
import json, os, subprocess, sys
from PIL import Image

SRC = "src"
OUT_MASTER = "master.mp4"
FRAMES_DIR = "frames/master"
FPS = 10
WIDTH = 1280
XFADE = 0.35

# chapter clip, trim start, trim end (seconds). Order = narrative.
CH = [
    ("exterior", "exterior.mp4", 0.0, 7.5),
    ("aero",     "tracking.mp4", 0.8, 8.6),
    ("engine",   "engine.mp4",   1.0, 9.2),
    ("wheels",   "details.mp4",  3.0, 9.2),   # skips crest (~2s) + headlight
    ("interior", "interior.mp4", 0.4, 8.6),
    ("performance","showcase.mp4",0.4, 9.0),
]

# unified cinematic grade: cool, semi-desaturated, contrast, slight crop to
# push corner watermarks out, subtle vignette.
GRADE = (
    "crop=trunc(iw*0.92/2)*2:trunc(ih*0.92/2)*2:(iw-trunc(iw*0.92/2)*2)/2:(ih-trunc(ih*0.92/2)*2)/2,"
    "eq=saturation=0.5:contrast=1.09:brightness=-0.015:gamma=0.97,"
    "colorbalance=rs=-0.02:gs=0.0:bs=0.06:rm=-0.01:bm=0.03:rh=-0.01:bh=0.04,"
    "vignette=angle=PI/4.5,"
    f"scale={WIDTH}:720,setsar=1,fps=24"
)

def dur(path):
    o = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration",
        "-of","csv=p=0",path],capture_output=True,text=True,check=True)
    return float(o.stdout.strip())

args = ["ffmpeg","-y","-v","error"]
for _,f,ss,to in CH:
    args += ["-ss",str(ss),"-to",str(to),"-i",os.path.join(SRC,f)]

filters=[]
seg_dur=[]
for i,(name,f,ss,to) in enumerate(CH):
    filters.append(f"[{i}:v]{GRADE}[n{i}]")
    seg_dur.append(to-ss)

meta=[{"name":CH[0][0],"start":0.0}]
prev="[n0]"; prev_end=seg_dur[0]
for i in range(1,len(CH)):
    offset=prev_end - XFADE
    out=f"[v{i}]"
    filters.append(f"{prev}[n{i}]xfade=transition=fade:duration={XFADE}:offset={offset:.4f}{out}")
    meta.append({"name":CH[i][0],"start":offset})
    prev=out; prev_end=offset+seg_dur[i]
total=prev_end

args += ["-filter_complex",";".join(filters),"-map",prev,
         "-c:v","libx264","-crf","17","-pix_fmt","yuv420p",OUT_MASTER]
print("building master film...")
subprocess.run(args,check=True)
print("master built:", round(total,2),"s")

# slice
os.makedirs(FRAMES_DIR,exist_ok=True)
for f in os.listdir(FRAMES_DIR):
    os.remove(os.path.join(FRAMES_DIR,f))
subprocess.run(["ffmpeg","-y","-v","error","-i",OUT_MASTER,
    "-vf",f"fps={FPS}","-q:v","2",os.path.join(FRAMES_DIR,"frame_%03d.png")],check=True)

pngs=sorted(f for f in os.listdir(FRAMES_DIR) if f.endswith(".png"))
for f in pngs:
    p=os.path.join(FRAMES_DIR,f)
    Image.open(p).convert("RGB").save(p.replace(".png",".webp"),"WEBP",quality=80,method=5)
    os.remove(p)

count=len([f for f in os.listdir(FRAMES_DIR) if f.endswith(".webp")])
manifest={"count":count,"pattern":"frames/master/frame_%03d.webp"}
json.dump(manifest,open(os.path.join(FRAMES_DIR,"manifest.json"),"w"))

size=sum(os.path.getsize(os.path.join(FRAMES_DIR,f)) for f in os.listdir(FRAMES_DIR))/1e6
print(f"\nframes: {count}  size: {size:.1f} MB  duration: {total:.2f}s")
print("\nchapter scroll fractions:")
for m in meta:
    print(f"  {m['name']:<12} {m['start']/total:.3f}")
# also emit fractions json
fr={m['name']:round(m['start']/total,4) for m in meta}
fr["_total_frames"]=count
json.dump(fr,open("chapter_fractions.json","w"),indent=2)
print("\nsaved chapter_fractions.json")
