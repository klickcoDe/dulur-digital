FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/.output ./.output
COPY --from=builder /app/public ./public
COPY --from=builder /app/migrations /app/migrations
ENV NODE_ENV=production
USER node
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]