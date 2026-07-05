#!/bin/bash
ffmpeg -i "public/videos/workshop1.MP4" -vcodec libx264 -crf 28 "public/videos/workshop_1.mp4" -y
ffmpeg -i "public/videos/workshop2.MP4" -vcodec libx264 -crf 28 "public/videos/workshop_2.mp4" -y
ffmpeg -i "public/images/Screenshot 2026-07-06 at 5.13.47 AM.png" -vf scale=1920:-1 -q:v 5 "public/images/workshop_3.jpg" -y

rm "public/videos/workshop1.MP4" "public/videos/workshop2.MP4"
rm "public/images/Screenshot 2026-07-06 at 5.13.47 AM.png"
