const http = require('http');
const mineflayer = require('mineflayer');

http.createServer((req, res) => {
  res.write("Bot is running!");
  res.end();
}).listen(process.env.PORT || 3000);

const botArgs = {
  host: process.env.MC_HOST,
  port: parseInt(process.env.MC_PORT),
  username: 'test_player_admin',
  version: '1.21.11',
};

let activityInterval;

function createBot() {
  const bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log('Bot successfully connected!');
    
    bot.chat('/login ' + process.env.MC_PASSW);

    clearInterval(activityInterval);

    activityInterval = setInterval(() => {
      const yaw = Math.random() * Math.PI * 2;
      const pitch = (Math.random() - 0.5) * Math.PI;
      bot.look(yaw, pitch);
      bot.swingArm();
    }, 30000);
  });

  bot.on('message', (jsonMsg) => {
    console.log(jsonMsg.toString());
  });

  bot.on('end', (reason) => {
    console.log(`Disconnected (${reason}). Retrying in 10 seconds...`);
    clearInterval(activityInterval);
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.error('Error:', err.message);
  });
}

createBot();
