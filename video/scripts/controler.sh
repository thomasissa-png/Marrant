#!/bin/bash
# Contrôle d'une vidéo finie : version d'envoi, volume, silence d'avant la chute, planches pour relecture.
# Usage : controler.sh <id> <rendu.mp4> <dossier de sortie>
set -e
cd "$(dirname "$0")/.."; I=$1; R=$2; D=$3; mkdir -p "$D" out/envoi
F=out/envoi/$I-$(basename "$R" .mp4 | cut -d- -f1).mp4
ffmpeg -v error -y -i "$R" -c:v libx264 -crf 24 -preset veryfast -pix_fmt yuv420p -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k -movflags +faststart "$F"
ffmpeg -v error -y -i "$F" -vn -ac 1 -ar 24000 "$D/$I.wav"
for p in 0 1 2; do ffmpeg -v error -y -i "$F" -vf "select='not(mod(n-2,16))*gte(n,$((p*256)))*lt(n,$((p*256+256)))',scale=250:-1,drawtext=text='%{pts\:flt}':fontsize=15:fontcolor=white:x=6:y=6,tile=8x2:padding=6:color=white" -frames:v 1 -fps_mode vfr "$D/$I-$((p+1)).png" || true; done
ffmpeg -v error -y -i "$F" -vf "scale=540:-1" -frames:v 1 "$D/$I-premiere.png"
python3 - "$I" "$F" <<'P'
import json, subprocess, sys
d = json.load(open(f'src/prise/{sys.argv[1]}.json')); p = d['phrases'][-4][-1]['fin']; q = d['phrases'][-3][0]['debut']
v = lambda a, b: [l.split(':')[-1].strip() for l in subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(a), '-t', str(b - a), '-i', sys.argv[2], '-vn', '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr.splitlines() if 'mean_volume' in l][0]
o = 5 / 30
print(sys.argv[1], 'silence', round(q - p, 2), 's :', v(p + o + .25, q + o - .05), '| parole :', v(0, p))
P
