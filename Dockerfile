FROM eclipse-temurin:21-jre-jammy

RUN apt-get update && apt-get install -y nodejs npm && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json ./
RUN npm install

COPY ViaProxy.jar ./
COPY bot.js ./

CMD sh -c "java -Xmx256M -jar ViaProxy.jar cli --bind-address 127.0.0.1:25568 --target-address ${MC_HOST}:${MC_PORT:-25565} --target-version 26.3 & node bot.js"
