require('dotenv').config();
const { SapphireClient } = require('@sapphire/framework');
const pino = require('pino');

const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

const client = new SapphireClient({
  logger,
  intents: ['Guilds', 'GuildMessages', 'GuildMembers', 'MessageContent'],
  defaultPrefix: process.env.PREFIX || '!',
});

client.prisma = require('./lib/prismaClient');
client.redis = require('./lib/redisClient');

client.once('ready', () => {
  logger.info(`Logged in as ${client.user.tag}`);
});

client.login(process.env.TOKEN).catch(err => {
  logger.error(err);
  process.exit(1);
});
