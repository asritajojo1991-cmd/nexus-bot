const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  PermissionFlagsBits
} = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ⚠️ Apna bot token yahan mat likhna.
// Baad mein hosting ke Environment Variables mein TOKEN add karenge.
const TOKEN = process.env.TOKEN;

// Slash Commands
const commands = [
  new SlashCommandBuilder()
    .setName("announce")
    .setDescription("Send an announcement")
    .addStringOption(option =>
      option
        .setName("message")
        .setDescription("Announcement message")
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .toJSON()
];

client.once("ready", async () => {
  console.log(`🌑 Nexus Bot is online as ${client.user.tag}`);

  const rest = new REST({ version: "10" }).setToken(TOKEN);

  try {
    await rest.put(
      Routes.applicationCommands(client.user.id),
      { body: commands }
    );

    console.log("✅ Slash commands registered!");
  } catch (error) {
    console.error(error);
  }
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "announce") {
    const message = interaction.options.getString("message");

    await interaction.reply({
      content: `📢 **PROJECT NEXUS ANNOUNCEMENT**\n\n${message}`,
      allowedMentions: { parse: [] }
    });
  }
});

client.login(TOKEN);
