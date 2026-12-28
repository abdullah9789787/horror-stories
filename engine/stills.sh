#!/bin/bash
# stills.sh STORY_DIR PART : one still per line plus the last seconds -> buildN/sheet.jpg
D="$1";P="$2";cd "$(dirname "$0")"
T=$(python3 - "$D/build$P/tl.json" <<'P'
import json,sys
d=json.load(open(sys.argv[1]));s=[x['a'] for x in d['SN']]+[d['DUR']];n=len(d['SN'])
print(','.join([str(round(s[i]*.35+s[i+1]*.65,2)) for i in range(n-1)]+[str(round(d['SN'][-1]['a']+.4,2))]+[str(round(d['SN'][-1]['b']+q,2)) for q in(.3,.9,1.2,1.5,1.8,2.1,2.6)]))
P
)
rm -f "$D/build$P"/s*.jpg;node "${RENDER:-render.js}" "$D" $P s $T && ffmpeg -y -v error -framerate 1 -i "$D/build$P/s%02d.jpg" -vf "scale=230:-1,tile=9x3:padding=3" -frames:v 1 "$D/build$P/sheet.jpg"
