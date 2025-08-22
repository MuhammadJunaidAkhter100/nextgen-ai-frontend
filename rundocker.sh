#!/bin/zsh
# unset npm_config_prefix && source ~/.nvm/nvm.sh && nvm use v18.19.0
#docker-compose down && docker-compose build --no-cache && docker-compose up
docker compose down &&  docker compose up --build --force-recreate -d