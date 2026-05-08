/** OOP >> 4 types:
 * 1. inheritance
 * 2. polymorphism
 * 3. abstraction
 * 4. encapsulation
 */
class Person {
    name: string; // common
    age: number; // common
    address: string; // common

    constructor(name: string, age: number, address: string) {
        this.name = name;
        this.age = age;
        this.address = address;
    }

    // common
    getSleep(numOfSleep: number) {
        console.log(`${this.name} ${numOfSleep} ghonta ghumai`);
    }
}

class Student extends Person {
    rollNo: number;

    constructor(name: string, age: number, address: string, rollNo: number) {
        super(name, age, address);
        this.rollNo = rollNo;
    }
}

const student1 = new Student(`Mr. X`, 18, 'Bangladesh', 1981);

class Teacher extends Person {
    designation: string; //own  property

    constructor(
        name: string,
        age: number,
        address: string,
        designation: string,
    ) {
        super(name, age, address);

        this.designation = designation;
    }

    // own method
    takeClass(numOfClass: number) {
        console.log(`${this.name} ${numOfClass} ghonta class nei`);
    }
}

const teacher1 = new Teacher(
    'Mr. Smart Teacher',
    45,
    'Bangladesh',
    'Senior teacher',
);
