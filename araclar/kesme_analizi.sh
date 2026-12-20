#!/usr/bin/env bash
# Sert sahne değişimlerinin zamanlarını yazar (eşik 0,3). 1,5 sn içindekileri tek küme say (flaş/dissolve patlamaları).
# Kullanım: bash kesme_analizi.sh video.mp4 > cuts.txt
ffmpeg -v info -i "$1" -vf "select='gt(scene,0.3)',showinfo" -an -f null - 2>&1 | grep -o "pts_time:[0-9.]*" | cut -d: -f2
