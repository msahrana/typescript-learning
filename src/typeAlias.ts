type User = {
    id: number;
    name: {
        firstName: string;
        middleName?: string;
        lastName: string
    };
    gender: 'male' | 'female' ;
    contactNo: string;
    address: {
        district: string;
        division: string
    };
    age?: number;
    isMarried?: boolean
}

const user1 : User = {
    id:1234,
    name:{
        firstName:'Sayed',
        lastName: 'Rana'
    },
    gender: 'male',
    contactNo: '01722445288',
    address: {
        district: 'Rangpur',
        division: 'Rangpur'
    },
    age: 44
}

const user2 : User = {
    id:1234,
    name:{
        firstName:'Mr',
        lastName: 'RANA'
    },
    gender: 'male',
    contactNo: '01725449799',
    address: {
        district: 'Rangpur',
        division: 'Rangpur'
    },
    age: 44,
    isMarried: true
}

type Name = string;
const myName: Name = "Me. X";

type AddFunc = (num1:number, num2: number) => number
const add: AddFunc = (num1 , num2 ) => num1 + num2
add(2,8)