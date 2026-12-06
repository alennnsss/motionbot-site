#!/usr/bin/env bash
# Готовит ролики и обложки для сайта: public/works/NN-name{.mp4,-muted.mp4,.webp}
set -euo pipefail
cd "$(dirname "$0")/.."
out=public/works
mkdir -p "$out"
R="$HOME/raw-motion-frame-videos"
F="$HOME/findy-job-ad/out"

# имя | видео | обложка
items=(
  "01-syroe-gotovoe|$R/1-syroe-gotovoe.mp4|$R/oblozhki/1-syroe-gotovoe.jpg"
  "02-skolko-stoit|$R/2-skolko-stoit.mp4|$R/oblozhki/2-skolko-stoit.jpg"
  "03-uderzhanie|$R/3-uderzhanie.mp4|$R/oblozhki/3-uderzhanie.jpg"
  "04-zakaz-v-direkte|$R/4-zakaz-v-direkte.mp4|$R/oblozhki/4-zakaz-v-direkte.jpg"
  "05-montazhka-iznutri|$R/5-montazhka-iznutri.mp4|$R/oblozhki/5-montazhka-iznutri.jpg"
  "06-findy-job|$F/findy-job-ad.mp4|$F/findy-job-poster.png"
)

vf="scale=720:1280:force_original_aspect_ratio=decrease,pad=720:1280:(ow-iw)/2:(oh-ih)/2,setsar=1"
for it in "${items[@]}"; do
  IFS='|' read -r name video poster <<<"$it"
  ffmpeg -loglevel error -y -i "$video" -vf "$vf" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p \
    -c:a aac -b:a 128k -movflags +faststart "$out/$name.mp4"
  ffmpeg -loglevel error -y -i "$video" -vf "$vf" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p \
    -an -movflags +faststart "$out/$name-muted.mp4"
  cwebp -quiet -q 78 -resize 720 0 "$poster" -o "$out/$name.webp"
  echo "$name: $(du -h "$out/$name.mp4" | cut -f1) / muted $(du -h "$out/$name-muted.mp4" | cut -f1)"
done
