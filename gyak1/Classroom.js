class Classroom {
    constructor(building, id, className) {
        this.building = building;
        this.id = id;
        this.className = className;
    }

    toString() {
        return `${this.building}${this.id}: ${this.className}`;
    }
}

module.exports = Classroom;
