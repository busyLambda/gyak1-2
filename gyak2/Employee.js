class Employee {
    constructor(row) {
        const splitted = row.split(';');
        this.name = splitted[0];
        this.annualSalary = parseInt(splitted[1].replace('$', ''));
        this.birthYear = parseInt(splitted[2]);
        this.location = splitted[3].trim();
    }

    getAge() {
        return new Date().getFullYear() - this.birthYear;
    }

    getMonthlySalaryHuf() {
        const exchangeRate = 361.51;
        return Math.round((this.annualSalary / 12) * exchangeRate);
    }
}

module.exports = Employee;
