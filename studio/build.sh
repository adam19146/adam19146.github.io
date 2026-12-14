#!/bin/sh
# usage: sh build.sh <film>   → out/<film>.mp4
set -e
LIB=${LIB:-$HOME/lemo-opuscar}; export LIB
HERE=$(cd "$(dirname "$0")" && pwd)
F=$1
export LEMO_ANGLE=swiftshader
mkdir -p "$HERE/out"
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --q "film=$F" --out "$HERE/out/$F.events.json"
node core/render/video.mjs "$HERE" --size 1080x1920 --q "film=$F" --fps 24 --workers 2 --out "$HERE/out/$F.video.mp4"
"$LIB/.venv/bin/python" "$HERE/mix.py" "$HERE/out/$F.events.json" "$HERE/out/$F.mix.wav"
# loudness: two-pass loudnorm to -14 LUFS (ffmpeg 6 here, so we mux ourselves)
M=$(ffmpeg -hide_banner -i "$HERE/out/$F.mix.wav" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
mi=$(echo "$M" | python3 -c "import json,sys;d=json.load(sys.stdin);print(f\"measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}\")")
ffmpeg -y -hide_banner -loglevel error -i "$HERE/out/$F.video.mp4" -i "$HERE/out/$F.mix.wav" \
  -filter_complex "[0:v]noise=alls=2:allf=t,format=yuv420p[v];[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:$mi:linear=true,aresample=48000[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 23 -c:a aac -b:a 192k -movflags +faststart -shortest "$HERE/out/$F.mp4"
echo "done $HERE/out/$F.mp4"
