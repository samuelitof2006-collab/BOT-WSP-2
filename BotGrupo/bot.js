
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function bienvenida(usuario) {
    console.log(`\n👋 ¡Bienvenido/a ${usuario} al grupo!`);
    console.log('Esperamos que disfrutes de este espacio ❤️');
    reglas();
}

function reglas() {
    console.log('\n📜 REGLAS DEL GRUPO');
    console.log('1. Respeta a todos los integrantes.');
    console.log('2. Evita el spam.');
    console.log('3. Mantén el buen ambiente.');
    console.log('4. Respeta a los administradores.');
    console.log('5. No compartas contenido inapropiado.');
    console.log('==============================\n');
}

console.log('🤖 BOT DEL GRUPO ACTIVADO');
console.log('Escribe un comando:');
console.log('!bienvenida Nombre');
console.log('!reglas');
console.log('!salir\n');

rl.on('line', (mensaje) => {
    if (mensaje.toLowerCase() === '!reglas') {
        reglas();
    } 
    else if (mensaje.toLowerCase().startsWith('!bienvenida ')) {
        const nombre = mensaje.substring(12).trim();
        if (nombre) bienvenida(nombre);
        else console.log('Escribe un nombre.');
    } 
    else if (mensaje.toLowerCase() === '!salir') {
        console.log('Bot finalizado.');
        rl.close();
    } 
    else {
        console.log('Comando no reconocido.');
    }
});
