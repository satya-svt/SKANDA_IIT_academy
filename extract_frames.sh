#!/bin/bash
ffmpeg -i "public/videos/about_1.mp4" -ss 00:00:01.000 -vframes 1 "public/images/about_1_frame.jpg" -y
ffmpeg -i "public/videos/about_2.mp4" -ss 00:00:01.000 -vframes 1 "public/images/about_2_frame.jpg" -y
ffmpeg -i "public/videos/results_compressed.mp4" -ss 00:00:01.000 -vframes 1 "public/images/results_frame.jpg" -y
ffmpeg -i "public/videos/sports_1.mp4" -ss 00:00:01.000 -vframes 1 "public/images/sports_1_frame.jpg" -y
ffmpeg -i "public/videos/sports_2.mp4" -ss 00:00:01.000 -vframes 1 "public/images/sports_2_frame.jpg" -y
ffmpeg -i "public/videos/workshop_1.mp4" -ss 00:00:01.000 -vframes 1 "public/images/workshop_1_frame.jpg" -y
ffmpeg -i "public/videos/workshop_2.mp4" -ss 00:00:01.000 -vframes 1 "public/images/workshop_2_frame.jpg" -y
ffmpeg -i "public/videos/culture_1.mp4" -ss 00:00:01.000 -vframes 1 "public/images/culture_1_frame.jpg" -y
ffmpeg -i "public/videos/culture_2.mp4" -ss 00:00:01.000 -vframes 1 "public/images/culture_2_frame.jpg" -y
ffmpeg -i "public/videos/culture_3.mp4" -ss 00:00:01.000 -vframes 1 "public/images/culture_3_frame.jpg" -y
ffmpeg -i "public/videos/culture_4.mp4" -ss 00:00:01.000 -vframes 1 "public/images/culture_4_frame.jpg" -y
ffmpeg -i "public/videos/culture_5.mp4" -ss 00:00:01.000 -vframes 1 "public/images/culture_5_frame.jpg" -y
ffmpeg -i "public/videos/culture_6.mp4" -ss 00:00:01.000 -vframes 1 "public/images/culture_6_frame.jpg" -y
