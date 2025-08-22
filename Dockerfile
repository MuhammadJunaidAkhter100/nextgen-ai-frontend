# syntax=docker/dockerfile:1

# Comments are provided throughout this file to help you get started.
# If you need more help, visit the Dockerfile reference guide at
# https://docs.docker.com/go/dockerfile-reference/

# Want to help us make this template better? Share your feedback here: https://forms.gle/ybq9Krt8jtBL3iCk7

ARG NODE_VERSION=16.1.0

FROM node:${NODE_VERSION}-alpine AS build

# FROM node:18 AS build

WORKDIR /app

COPY package*.json .
COPY . .

RUN npm ci

RUN npm run build
# RUN npm prune --production

FROM node:${NODE_VERSION}-alpine AS run

ENV NODE_ENV=production

WORKDIR /app
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/. ./
RUN ulimit -c unlimited

# RUN npm run build
# RUN npm prune --production


EXPOSE 3001

CMD npm run start:prod
# ENTRYPOINT ["node", "start"]