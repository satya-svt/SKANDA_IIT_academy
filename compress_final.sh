#!/bin/bash
ffmpeg -i "public/videos/ev5.MP4" -vcodec libx264 -crf 28 "public/videos/culture_4.mp4" -y
ffmpeg -i "public/videos/ev4.MP4" -vcodec libx264 -crf 28 "public/videos/culture_5.mp4" -y
ffmpeg -i "public/videos/jadarapu.MP4" -vcodec libx264 -crf 28 "public/videos/jadarapu_compressed.mp4" -y

rm "public/videos/ev4.MP4" "public/videos/ev5.MP4" "public/videos/jadarapu.MP4"
