FROM node:24-trixie-slim AS builder

WORKDIR /app

COPY . .

RUN npm install
RUN npm run build

FROM nginx:stable-alpine-slim

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]