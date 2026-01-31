const readline = require('readline');
const readFile = require('./fileReader');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Kérem adjon meg egy egész számot: ', (answer) => {
    const count = parseInt(answer);
    const heights = [];

    for (let i = 0; i < count; i++) {
        heights.push(Math.floor(Math.random() * (200 - 150 + 1)) + 150);
    }

    heights.sort((a, b) => a - b);
    console.log('A tömb tartalma (rendezve):', heights);

    console.log('\n--- Beolvasott tantermek ---\n');

    try {
        const rooms = readFile('petrik-termek.csv');
        rooms.forEach(room => console.log(room.toString()));
    } catch (error) {
        console.log('Hiba történt a fájl beolvasása közben.');
    }

    rl.close();
});
