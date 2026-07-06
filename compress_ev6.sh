#!/bin/bash
ffmpeg -i "public/videos/ev6.MP4" -vcodec libx264 -crf 28 "public/videos/culture_6.mp4" -y
rm "public/videos/ev6.MP4"
