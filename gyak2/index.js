const readline = require('readline');
const task1 = require('./task1');
const task2 = require('./task2');
const task3 = require('./task3');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (query) => new Promise((resolve) => rl.question(query, resolve));

async function main() {
    await task1(ask);
    await task2(ask);
    await task3(ask);
    rl.close();
}

main();
