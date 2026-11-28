
const os = require('os');

async function infoCommand(sock, chatId, message) {
    try {
        const uptimeSeconds = process.uptime();
        const uptime = new Date(uptimeSeconds * 1000).toISOString().substr(11, 8);

        const infoMessage = `
--------------------------------------------
➥ 𝐇𝐞𝐲 𝐌𝐫/𝐌𝐢𝐬𝐬
╭────《  𝐌𝐘 𝐒𝐄𝐋𝐅 》────⊷
│ ╭────────✧❁✧────────◆
│ │ 🌸 𝐍𝐀𝐌𝐄 :- 𝐄𝐖,𝐑 𝐇𝐀𝐒𝐀𝐍
│ │ 🏡 𝐅𝐑𝐎𝐌 :- 𝐃𝐇𝐀𝐊𝐀
│ │ 📘 𝐂𝐋𝐀𝐒𝐒 :- 𝐇𝐈𝐃𝐄
│ │ 💖 𝐑𝐋𝐒 :- 𝐒𝐈𝐍𝐆𝐋𝐄 𝐔𝐋𝐓𝐀 𝐏𝐑𝐎 𝐌𝐀𝐗
│ │ 🎯 𝐇𝐎𝐁𝐁𝐘 :- 𝐑𝐈𝐃𝐄
│ │ ☎️ 𝐍𝐔𝐌𝐁𝐄𝐑 :- 𝟖𝟖𝟎𝟏𝟑𝟏𝟎𝟒𝟕𝟏𝟔𝟎𝟑
│ │ ..𝐘𝐎𝐔 𝐂𝐀𝐍 𝐒𝐄𝐄 𝐌𝐘 𝐒𝐓𝐀𝐓𝐔𝐒..
│ ╰────────✧❁✧────────◆
╰══════════════════⊷
--------------------------------------------

🖥️ *Server Info:*
• Platform       : ${os.platform()}
• CPU            : ${os.cpus()[0].model.split(' ')[0]}
• Node.js Version: ${process.version}
• Uptime         : ${uptime}
• Total Memory   : ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB
• Free Memory    : ${(os.freemem() / (1024 ** 3)).toFixed(2)} GB

   *Powered by 𝐁𝐇- 𝐇𝐀𝐒𝐀𝐍 𝐗-𝐌𝐃*`;

        const imageUrl = "https://res.cloudinary.com/dqqyvozdw/image/upload/v1795874866/j4mycpoiyot6ug6nkpih.png";

        await sock.sendMessage(chatId, {
            image: { url: imageUrl },
            caption: infoMessage
        }, { quoted: message });

    } catch (error) {
        console.error('Error in info command:', error);
        await sock.sendMessage(chatId, {
            text: '❌ An error occurred while fetching info.'
        });
    }
}
