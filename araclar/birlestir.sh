#!/usr/bin/env bash
# Kare PNG'leri + sesi MP4'e birleştirir. Kullanım: bash birlestir.sh kareler_klasoru voice.mp3 cikti.mp4 [ses_gecikmesi=0.3] [sure=10]
D="${4:-0.3}"; T="${5:-10}"
ffmpeg -v error -y -framerate 30 -i "$1/%04d.png" -itsoffset "$D" -i "$2" -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 128k -af apad -t "$T" "$3" \
 && ffprobe -v error -show_entries format=duration:stream=codec_type,width,height -of csv=p=0 "$3"
