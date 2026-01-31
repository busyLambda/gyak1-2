const task2 = async (ask) => {
    console.log('2. feladat:');

    const fillSet = async (name) => {
        const set = [];
        let i = 1;
        while (true) {
            const input = await ask(`'${name}' halmaz ${i}. eleme: `);
            if (input === "") break;
            const val = parseInt(input);
            if (set.includes(val)) {
                console.log(`HIBA! a(z) ${val} már benne van a(z) '${name}' halmazban!`);
            } else {
                set.push(val);
                i++;
            }
        }
        console.log(`'${name}' halmaz feltöltése befejeződött!`);
        return set;
    };

    const setA = await fillSet('A');
    const setB = await fillSet('B');
    console.log("'A' halmaz elemei:", setA);
    console.log("'B' halmaz elemei:", setB);

    const intersection = setA.filter(x => setB.includes(x));
    console.log(intersection.length ? `A∩B: [${intersection}]` : "a két halmaz metszete üres halmaz");
    console.log("");
};

module.exports = task2;
