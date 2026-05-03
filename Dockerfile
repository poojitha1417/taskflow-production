# Build Frontend
FROM node:20-alpine AS frontend-builder
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Build Backend
FROM node:20-alpine
RUN apk add --no-cache openssl
WORKDIR /app
COPY server/package*.json ./server/
RUN cd server && npm install
COPY server/ ./server/
COPY --from=frontend-builder /app/client/dist ./client/dist

# Setup Prisma
RUN cd server && npx prisma generate

RUN mkdir -p /data

ENV NODE_ENV=production
ENV DATABASE_URL="file:/data/taskflow.db"
ENV JWT_SECRET="your-secure-random-secret-key"
CMD ["npm", "start", "--prefix", "server"]
