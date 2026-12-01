FROM node:26
WORKDIR /usr/src/app
COPY --chown=node:node . .
RUN --mount=type=cache,target=/root/.npm npm install

ENV DEBUG=playground:*
USER node
CMD [ "npm", "run", "dev" ]