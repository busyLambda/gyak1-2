const task1 = async (ask) => {
    console.log('1. feladat:');
    const num = await ask('Írj be egy egész számot: ');
    const text = await ask('Írj be egy tetszőleges szöveget: ');
    const result = Array(parseInt(num)).fill(text.toUpperCase()).join(' ');
    console.log(`megoldás: ${result}\n`);
};

module.exports = task1;
