
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    console.log('Escanea el QR para conectar WhatsApp:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('🤖 BOT DEL GRUPO CONECTADO');
});

client.on('message', async (message) => {
    if (!message.from.endsWith('@g.us')) return;

    const texto = message.body.toLowerCase().trim();

    if (texto === '!reglas') {
        await message.reply(
            '📜 REGLAS DEL GRUPO\n\n' +
            '1. Respeta a todos los integrantes.\n' +
            '2. Evita el spam.\n' +
            '3. Mantén el buen ambiente.\n' +
            '4. Respeta a los administradores.\n' +
            '5. No compartas contenido inapropiado.'
        );
    }
});

client.initialize();


