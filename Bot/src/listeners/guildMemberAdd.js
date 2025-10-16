const { Listener } = require('@sapphire/framework');

class GuildMemberAddListener extends Listener {
  constructor(context, options) {
    super(context, {
      ...options,
      name: 'guildMemberAdd',
      event: 'guildMemberAdd'
    });
  }

  async run(member) {
    try {
      const welcome = `Welcome, ${member.user.tag}!`;
      const channel = member.guild.systemChannel;
      if (channel) channel.send(welcome);
    } catch (error) {
      this.container.logger?.error(error);
    }
  }
}

module.exports = {
  GuildMemberAddListener
};
