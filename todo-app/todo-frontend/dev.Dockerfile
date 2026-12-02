FROM node:24
WORKDIR /usr/src/app
COPY . .
RUN --mount=type=cache,target=/root/.npm npm install

ENV VITE_BACKEND_URL=http://localhost:3000
CMD [ "npm", "run", "dev", "--", "--host" ]