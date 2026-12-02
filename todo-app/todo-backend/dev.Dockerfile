FROM node:26
WORKDIR /usr/src/app
COPY --chown=node:node . .
RUN --mount=type=cache,target=/root/.npm npm install

ENV MONGO_URL=mongodb://root:example@mongo:27017/the_database?authSource=admin
ENV REDIS_URL=redis://default:the_redis_pass@redis:6379/0

USER node
CMD [ "npm", "run", "dev" ]