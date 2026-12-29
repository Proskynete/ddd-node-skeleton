FROM node:26-slim

WORKDIR /code

COPY package.json package-lock.json ./
RUN npm ci