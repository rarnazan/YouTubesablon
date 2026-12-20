#!/usr/bin/env bash
# Panel için 3 sn'de bir kare, 320x180, 8x8 sprite sayfaları üretir: panel/s/<id>_1.jpg ...
# Kullanım: bash kareler_sprite.sh video.mp4 v1   (panel/s/ klasörüne yazar; depoya eklenmez)
mkdir -p "$(dirname "$0")/../panel/s"
ffmpeg -v error -y -i "$1" -vf "fps=1/3,scale=320:180,tile=8x8" -q:v 6 "$(dirname "$0")/../panel/s/${2}_%d.jpg"
