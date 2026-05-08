/** type use: normal case and array & function */
type User = {
    name: string;
    age: number;
};
type Role = {
    role: 'admin' | 'user';
};
type UserWithRole = User & Role;
const user1: UserWithRole = {
    name: 'Mr.X',
    age: 100,
    role: 'admin',
};
type IsAdmin = boolean;

const isAdmin: IsAdmin = false;

/** interface : object type: (object, array, function) but best is object & function */
// Rule:1
interface IUser {
    name: string;
    age: number;
}
interface IUser {
    role: 'admin' | 'user';
}
const user2: IUser = {
    name: 'Mr. Y',
    age: 102,
    role: 'admin',
};
// Rule:2 [better]
interface IUserWithRole extends IUser {
    role: 'admin' | 'user';
}
const user3: IUserWithRole = {
    name: 'Mr.X',
    age: 100,
    role: 'admin',
};

// array : type is best for array
type Friends = string[];
const friends1: Friends = ['A', 'B', 'C'];

interface IFriends {
    [index: number]: string;
}
const friends2: IFriends = ['A', 'B', 'C'];

// function: interface or type is best for function
type Add = (num1: number, num2: number) => number;
const add1: Add = (num1, num2) => num1 + num2;

interface IAdd {
    (num1: number, num2: number): number;
}
const add2: IAdd = (num1, num2) => num1 + num2;
