#!/bin/bash
# Kontaktbogen: Anfang, Mitte, Ende eines Clips
n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$1")
ffmpeg -y -loglevel error -i "$1" -vf "select='eq(n,0)+eq(n,$((n/2)))+eq(n,$((n-1)))',scale=640:-1,tile=3x1" -frames:v 1 -vsync 0 "$2"
