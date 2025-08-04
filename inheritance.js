// class Animal {
//     constructor(name) {
//         this.name = name;
//     }
//     speak() {
//         console.log(`${this.name} sedang berbicara.`);
//     }
// }

// class Dog extends Animal {
//     constructor(name, breed) {
//         super(name);
//         this.breed = breed;
//     }
//     bark() {
//         console.log(`${this.name} si ${this.breed} sedang menggonggong.`);
//     }
// }

// class Bird extends Animal {
//     constructor(name, species) {
//         super(name);
//         this.species = species;
//     }
//     fly() {
//         console.log(`${this.name} si ${this.species} sedang terbang.`);
//     }
// }

// const anjing = new Dog("franz", "Golden Retriever");
// anjing.speak();
// anjing.bark();

// const burung = new Bird("kiki", "Burung Kenari");
// burung.speak();
// burung.fly();

class Employee {
    constructor(nama, position, salary) {
        this.nama = nama;
        this.position = position;
        this.salary = salary;
    }
}

class Manager extends Employee {
    constructor(nama, position, salary, departement) {
        super(nama, position, salary);
        this.departement = departement;
    }
    start() {
        console.log(`${this.nama} memulai tugas sebagai ${this.position}`);
    }               

    lead() {
        console.log(`${this.nama} memimpin departement ${this.departement}`);
    }
}

const emp = new Employee("bapak nya ryu kintaro", "Staff", 5000000);
const mgr = new Manager("ryu kintaro", "Manager", 10000000, "IT");

console.log(emp);
console.log(mgr);
mgr.lead();
mgr.start(); 


