const fs = require('fs');
const Classroom = require('./Classroom');

function readFile(filename) {
    const data = fs.readFileSync(filename, 'utf-8');
    const lines = data.trim().split('\n');
    
    const rows = lines.slice(1);
    
    return rows.map(line => {
        const [building, id, className] = line.split(';');
        return new Classroom(building, parseInt(id), className);
    });
}

module.exports = readFile;
