#!/bin/bash
# finish.sh STORY_DIR PART : render 1080x1920@30 with 4 workers, mix, mux, check -> partN.mp4
set -e;D="$1";P="$2";cd "$(dirname "$0")";W="$D/build$P";rm -f "$W"/seg*.mp4;pids=
python3 mix.py "$D" $P & pids=$!
for k in 0 1 2 3;do node "${RENDER:-render.js}" "$D" $P $k 4 & pids="$pids $!";done;for p in $pids;do wait $p;done
for k in 0 1 2 3;do echo "file seg0$k.mp4";done > "$W/l.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$W/l.txt" -i "$W/mix.wav" -c:v libx264 -preset veryfast -crf 25 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af loudnorm=I=-15:TP=-1.5:LRA=14 -ar 44100 -c:a aac -b:a 160k -movflags +faststart -shortest "$D/part$P.mp4"
ffmpeg -v error -i "$D/part$P.mp4" -f null - && echo "decode ok $(ffprobe -v error -show_entries stream=width,height,duration -of csv=p=0 "$D/part$P.mp4" | tr '\n' ' ') $(du -m "$D/part$P.mp4" | cut -f1)MB"
ffmpeg -v info -i "$D/part$P.mp4" -vn -af volumedetect -f null - 2>&1 | grep -oE "(mean|max)_volume.*"
ffmpeg -y -v error -i "$D/part$P.mp4" -vf "fps=1,scale=170:-1,tile=15x3:padding=3" -frames:v 1 "$W/final.jpg"
