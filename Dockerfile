FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY src ./src

USER node

ENV NODE_ENV=production

ENTRYPOINT ["node", "src/index.mjs"]
