FROM node:18.20-alpine
WORKDIR /frontend
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY --chown=node:node . .
USER node
EXPOSE 8080
CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--port", "8080"]
