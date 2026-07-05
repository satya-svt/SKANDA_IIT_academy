#!/bin/bash
ffmpeg -i "public/videos/sports2.MP4" -vcodec libx264 -crf 28 "public/videos/sports_1.mp4" -y
ffmpeg -i "public/videos/sports1.MP4" -vcodec libx264 -crf 28 "public/videos/sports_2.mp4" -y
ffmpeg -i "public/images/Screenshot 2026-07-06 at 4.50.20 AM.png" -vf scale=1920:-1 -q:v 5 "public/images/sports_3.jpg" -y
ffmpeg -i "public/images/Screenshot 2026-07-06 at 4.50.38 AM.png" -vf scale=1920:-1 -q:v 5 "public/images/sports_4.jpg" -y

rm "public/videos/sports1.MP4" "public/videos/sports2.MP4"
rm "public/images/Screenshot 2026-07-06 at 4.50.20 AM.png" "public/images/Screenshot 2026-07-06 at 4.50.38 AM.png"
