#!/bin/bash
# Replays the original intro flow exactly as it was done, timing each step.
set -e
ROOT="/Users/zach/Library/Application Support/Claude/scratch-workspaces/b9ba9de0-ee60-4b81-b6aa-1ec543da6648/396c4a5f-ff36-4355-acec-e9e4317c58f0/scratch-2026-12-12-7f4c85"
SK="$ROOT/zachs-motion-graphic-into-guide"
PY=/private/tmp/claude-501/s/779747267297/scratchpad/wenv/bin/python
IN=/Users/zach/Downloads/coding-classmates-intro-raw.mp4
W="$ROOT/speedup/run-baseline"; rm -rf "$W"; mkdir -p "$W"
P="$W/project"; cp -R "$SK/assets/remotion-template" "$P"; ln -s "$ROOT/intro-edit/node_modules" "$P/node_modules"
t(){ local s=$(python3 -c 'import time;print(time.time())'); "$@" >/dev/null 2>&1; python3 -c "import time;print(f'{time.time()-$s:7.2f}s')"; }
step(){ printf "%-28s" "$1"; shift; t "$@"; }
T0=$(python3 -c 'import time;print(time.time())')
step "1 probe + look frames" bash -c "ffprobe -v error -show_entries format=duration -of csv=p=0 '$IN'; for x in 2 15 30 45 60 90 150 200; do ffmpeg -v error -y -ss \$x -i '$IN' -frames:v 1 -vf scale=480:-1 '$W'/f\$x.jpg; done"
step "2 transcribe (small.en)" "$PY" "$SK/scripts/transcribe.py" "$IN" "$W"
step "3 cut pauses" "$PY" "$SK/scripts/cut_pauses.py" "$IN" "$W/audio.wav" 0 50.5 "$P"
step "4 test stills (10 calls)" bash -c "cd '$P' && npx tsc --noEmit -p . && for f in 60 195 300 366 465 700 800 900 1100 1300; do npx remotion still src/index.ts Intro '$W'/s\$f.png --frame=\$f --scale=0.25 --log=error; done"
step "5 full render" bash -c "cd '$P' && npx remotion render src/index.ts Intro '$W/out.mp4' --log=error"
step "6 verify (frames+re-transcribe)" bash -c "ffprobe -v error -show_entries format=duration -of csv=p=0 '$W/out.mp4'; ffmpeg -hide_banner -i '$W/out.mp4' -af volumedetect -f null - ; for x in 2.8 4.5 13 26.8 30.5 35.3 44; do ffmpeg -v error -y -ss \$x -i '$W/out.mp4' -frames:v 1 -vf scale=480:-1 '$W'/c\$x.png; done; mkdir -p '$W/v'; '$PY' '$SK/scripts/transcribe.py' '$W/out.mp4' '$W/v'"
python3 -c "import time;print(f'TOTAL machine time {time.time()-$T0:7.2f}s')"
