const fs = require('fs');
const Employee = require('./Employee');

const task3 = async (ask) => {
    console.log('3. feladat:');
    try {
        const data = fs.readFileSync('employees.txt', 'utf-8');
        const employees = data.trim().split('\n').map(line => new Employee(line));

        console.log(`3.2: a cégnél ${employees.length} programozó dolgozik!`);

        const totalAnnual = employees.reduce((sum, emp) => sum + emp.annualSalary, 0);
        const avgMonthly = totalAnnual / employees.length / 12;
        console.log(`3.3: az alkalmazottak havi átlagjövedelme: $${avgMonthly.toFixed(1)}`);

        const searchName = await ask('3.3: írd be a keresett nevet: ');
        const found = employees.find(e => e.name.toLowerCase() === searchName.toLowerCase());

        if (found) {
            console.log(`életkor: ${found.getAge()}`);
            console.log(`székhely: ${found.location}`);
            console.log(`havi fizetés: ${found.getMonthlySalaryHuf()} HUF`);
        } else {
            console.log('nincs ilyen nevű alkalmazott a cégnél');
        }
    } catch (err) {
        console.log('Hiba a fájl beolvasása során.');
    }
};

module.exports = task3;
