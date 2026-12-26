FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y openjdk-21-jre-headless curl && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json ./
RUN npm install

RUN curl -L -o ViaProxy.jar "https://github.com/ViaVersion/ViaProxy/releases/download/v3.5.1/ViaProxy-3.5.1.jar"

COPY bot.js ./

CMD sh -c "java -Xmx256M -jar ViaProxy.jar cli --bind-address 127.0.0.1:25568 --target-address ${MC_HOST}:${MC_PORT:-25565} --target-version 26.3 & node bot.js"
