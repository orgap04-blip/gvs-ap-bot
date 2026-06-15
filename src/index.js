require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const queue = require('./systems/queue');
const matchmaking = require('./systems/matchmaking');
const elo = require('./systems/elo');
const reputation = require('./systems/reputation');
const antiSpam = require('./systems/antiSpam');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// BOT ONLINE
client.once('clientReady', () => {
  console.log(`🤖 Bot online: ${client.user.tag}`);
});

// MENSAGENS
client.on('messageCreate', async (message) => {

  if (message.author.bot) return;

  // ANTI SPAM
  if (antiSpam.isSpam(message.author.id)) {
    return message.reply('⚠️ Você está enviando mensagens muito rápido.');
  }

  // ANTI TOXICIDADE
  const badWords = [
    'fdp',
    'lixo',
    'idiota',
    'burro',
    'otario',
    'vsf'
  ];

  const content = message.content.toLowerCase();

  if (badWords.some(word => content.includes(word))) {

    reputation.removeRep(message.author.id);

    return message.reply(
      '⚠️ Linguagem tóxica detectada. Sua reputação foi reduzida.'
    );
  }

  // PING
  if (message.content === '!ping') {
    return message.reply('🏓 Pong!');
  }

  // PERFIL
  if (message.content === '!perfil') {

    const player = elo.getPlayer(message.author.id);
    const rep = reputation.getRep(message.author.id);

    return message.reply(
      `👤 PERFIL\n\n🏆 Elo: ${player.elo}\n✅ Wins: ${player.wins}\n❌ Losses: ${player.losses}\n⭐ Reputação: ${rep}`
    );
  }

  // WIN
  if (message.content === '!win') {

    const player = elo.win(message.author.id);

    return message.reply(
      `🏆 Vitória registrada!\n\n📈 Elo: ${player.elo}`
    );
  }

  // LOSE
  if (message.content === '!lose') {

    const player = elo.lose(message.author.id);

    return message.reply(
      `💀 Derrota registrada!\n\n📉 Elo: ${player.elo}`
    );
  }

  // RANK
  if (message.content === '!rank') {

    const leaderboard = elo.getLeaderboard();

    let text = '🏆 TOP PLAYERS\n\n';

    leaderboard.forEach((player, index) => {

      text += `${index + 1}. <@${player.id}> | ${player.elo} ELO\n`;
    });

    return message.reply(text);
  }

  // REP
  if (message.content === '!rep') {

    const rep = reputation.getRep(message.author.id);

    return message.reply(
      `⭐ Sua reputação atual: ${rep}`
    );
  }

  // FILA
  if (message.content.startsWith('!entrar')) {

    try {

      const args = message.content.split(' ');
      const mode = args[1];

      if (!mode) {
        return message.reply('❌ Use: !entrar x1');
      }

      const added = queue.addPlayer(
        message.author.id,
        mode
      );

      if (!added) {
        return message.reply(
          '❌ Você já está na fila.'
        );
      }

      const total = queue.getQueue(mode).length;

      await message.reply(
        `🎮 Entrou na fila ${mode.toUpperCase()} | Players: ${total}`
      );

      // MATCH
      const match = matchmaking.checkMatch(mode);

      if (match.found) {

        await message.channel.send(
          `⚔ PARTIDA ENCONTRADA!\n\n👤 <@${match.players[0]}>\nVS\n👤 <@${match.players[1]}>`
        );
      }

    } catch (error) {

      console.error(error);

      message.reply(
        '❌ Erro ao entrar na fila.'
      );
    }
  }

});

// ERROS
process.on('uncaughtException', (error) => {
  console.error(error);
});

process.on('unhandledRejection', (error) => {
  console.error(error);
});

client.login(process.env.TOKEN);