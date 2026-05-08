/** type guard */
// 1. by typeof guard using type

type AlphaNumeric = number | string;

const add = (num1: AlphaNumeric, num2: AlphaNumeric) => {
    if (typeof num1 === 'number' && typeof num2 === 'number') {
        return num1 + num2;
    } else {
        num1.toString() + num2.toString();
    }
};

add(2, 2); // 4

add(2, '2'); // 22

add('2', 2); // 22

add('2', '2'); //

// 2. by in guard using type

type NormalUser = {
    name: string;
};

type AdminUser = {
    name: string;
    role: 'Admin';
};

const getUserInfo1 = (user: NormalUser | AdminUser) => {
    if ('role' in user) {
        console.log(`This is Mr. ${user.name} and his role is : ${user.role}`);
    } else {
        console.log(` ${user.name}`);
    }
};

getUserInfo1({ name: 'Rana', role: 'Admin' });

// 3. type guard/ type narrowing using class

class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    getSleep(numOfHours: number) {
        console.log(`${this.name} daily ${numOfHours} hour ghumai`);
    }
}

class Student extends Person {
    constructor(name: string) {
        super(name);
    }

    doStudy(numOfHours: number) {
        console.log(`${this.name} daily ${numOfHours} hour study kore`);
    }
}

class Teacher extends Person {
    constructor(name: string) {
        super(name);
    }

    takeClass(numOfHours: number) {
        console.log(`${this.name} daily ${numOfHours} hour class nei`);
    }
}

// 4. function guard by instance of

const isStudent = (user: Person) => {
    return user instanceof Student; // user is Student
};

const isTeacher = (user: Person) => {
    return user instanceof Teacher; // user is Teacher
};

const getUserInfo2 = (user: Person) => {
    if (isStudent(user)) {
        user.doStudy(10);
    } else if (isTeacher(user)) {
        user.takeClass(5);
    } else {
        user.getSleep(15);
    }
};

const student1 = new Student('Mr. student');
const teacher1 = new Teacher('Mr. teacher');
const person1 = new Person('Mr. Person');

getUserInfo2(person1);
