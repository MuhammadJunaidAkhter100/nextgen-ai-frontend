#!/bin/zsh
cd ../backend
ps aux | grep "python run.py" |grep -v "grep"  | awk '{print $2}' |  xargs kill -9

python run.py --http --host 127.0.0.1 --port 5001

