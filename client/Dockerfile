# ------------------------------------------------------------
# React Client Dockerfile
# ------------------------------------------------------------
# This file is currently for documentation only.
# It's commented out because we're running locally with Vite.
# To use in production, uncomment and build with Docker.
# ------------------------------------------------------------

# # 1. Use an official Node image as base
# FROM node:20-alpine AS build

# # 2. Set working directory
# WORKDIR /app

# # 3. Copy package.json and install dependencies
# COPY package*.json ./
# RUN npm install

# # 4. Copy the rest of the app and build it
# COPY . .
# RUN npm run build

# # 5. Use a lightweight web server to serve the build files
# FROM nginx:alpine
# COPY --from=build /app/dist /usr/share/nginx/html

# # 6. Expose port and run
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]

# ------------------------------------------------------------
# To build & run (after uncommenting):
# docker build -t react-client .
# docker run -p 3000:80 react-client
# ------------------------------------------------------------
