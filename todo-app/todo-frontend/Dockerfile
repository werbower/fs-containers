FROM node:24 AS build
WORKDIR /usr/src/app
COPY . .
ENV VITE_BACKEND_URL=http://localhost:3000
RUN --mount=type=cache,target=/root/.npm npm ci
RUN npm run build

FROM node:24 AS test
WORKDIR /usr/src/app
COPY --from=build /usr/src/app .
RUN npm run test

FROM nginx:1.31-alpine
COPY ./nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
COPY --from=test /usr/src/app/dist /usr/share/nginx/html
CMD [ "nginx", "-g", "daemon off;" ]
