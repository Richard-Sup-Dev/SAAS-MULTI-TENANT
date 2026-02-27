FROM node:20
RUN apt-get update && apt-get install -y netcat-openbsd
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENV DATABASE_URL=postgres://saas_user:saas_pass@db:5432/saas_db
RUN npm run build
RUN ls -lR dist/
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh
EXPOSE 4000
ENTRYPOINT ["/entrypoint.sh"]
