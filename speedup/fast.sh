#!/bin/bash
# The same flow as baseline.sh, using the faster skill scripts.
set -e
ROOT="/Users/zach/Library/Application Support/Claude/scratch-workspaces/b9ba9de0-ee60-4b81-b6aa-1ec543da6648/396c4a5f-ff36-4355-acec-e9e4317c58f0/scratch-2026-12-12-7f4c85"
SK="$ROOT/zachs-motion-graphic-into-guide"
PY=/private/tmp/claude-501/s/779747267297/scratchpad/wenv/bin/python
IN=/Users/zach/Downloads/coding-classmates-intro-raw.mp4
W="$ROOT/speedup/run-fast"; rm -rf "$W"; mkdir -p "$W"
P="$W/project"; cp -R "$SK/assets/remotion-template" "$P"; ln -s "$ROOT/intro-edit/node_modules" "$P/node_modules"
t(){ local s=$(python3 -c 'import time;print(time.time())'); "$@" > "$W/log-$RANDOM.txt" 2>&1; python3 -c "import time;print(f'{time.time()-$s:7.2f}s')"; }
step(){ printf "%-34s" "$1"; shift; t "$@"; }
T0=$(python3 -c 'import time;print(time.time())')
step "1 transcribe first 90s (greedy)" "$PY" "$SK/scripts/transcribe.py" "$IN" "$W" --max 90
step "2 cut pauses (hardware encode)" "$PY" "$SK/scripts/cut_pauses.py" "$IN" "$W/audio.wav" 0 50.5 "$P"
step "3 stills + render (one process)" bash -c "cd '$P' && node render.mjs out/video.mp4 --stills out/stills"
step "4 check (parallel)" "$PY" "$SK/scripts/check_video.py" "$P/out/video.mp4" "$P" "$W/check" --words zach,disney,roadmap,claude,connectors
python3 -c "import time;print(f'TOTAL machine time {time.time()-$T0:7.2f}s')"
