# ---------- Backend Dockerfile ----------
FROM node:20-alpine AS base

WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy TypeScript source
COPY . .

# Build the TypeScript code
RUN npm run build

# Production image
FROM node:20-alpine AS prod
WORKDIR /app

COPY --from=base /app/package*.json ./
RUN npm install --omit=dev

COPY --from=base /app/dist ./dist

# Expose the backend port
EXPOSE 4000

# Start the app
CMD ["node", "dist/server.js"]
