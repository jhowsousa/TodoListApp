FROM node:20-alpine

# Install OpenSSL for Prisma query engine
RUN apk add --no-cache openssl openssl-dev

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma

RUN npm install --production=false

# Generate Prisma client
RUN npx prisma generate

COPY . .

RUN npm run build

# Copy entrypoint script
COPY entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh

EXPOSE 3000

ENTRYPOINT ["/app/entrypoint.sh"]
