#!/bin/bash
ffmpeg -i "public/videos/ev2.MP4" -vcodec libx264 -crf 28 "public/videos/culture_1.mp4" -y
ffmpeg -i "public/videos/ev3.MP4" -vcodec libx264 -crf 28 "public/videos/culture_2.mp4" -y
ffmpeg -i "public/videos/ev1.MP4" -vcodec libx264 -crf 28 "public/videos/culture_3.mp4" -y

rm "public/videos/ev1.MP4" "public/videos/ev2.MP4" "public/videos/ev3.MP4"
