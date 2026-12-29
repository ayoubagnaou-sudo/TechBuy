FROM node:18.20-alpine
WORKDIR /frontend
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY angular.json karma.conf.js tsconfig.json tsconfig.app.json tsconfig.spec.json ./
COPY --chown=node:node src ./src
USER node
EXPOSE 8080
CMD ["./node_modules/.bin/ng", "serve", "--host", "0.0.0.0", "--port", "8080"]
