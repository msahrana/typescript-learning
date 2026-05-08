// JS : array , object, function
// TS :array , object , function, tuple

let bazarList : string[]= ['Egg', 'Meet', 'Fish'] //best
bazarList.push('12')

let mixedArr :(string | number)[] = ["eggs", 12, "milk", 1, "sugar", 2]
mixedArr.push('apple')
mixedArr.push(2)

let mixedArr2 :any[] = ["eggs", 12, "milk", 1, "sugar", 2]
mixedArr2.push(2)
mixedArr2.push('Fruits')
mixedArr2.push(true)

let coordinate: [number,number] = [20,30]
let coordinate2: [number,number,number] = [20,30,40]
let coordinate3: number[] = [20,30,40]
let coordinate4: any[] = [20,30,40,'rana'] //Not recommended
let couple: [string, string] = ["Husband", "wife"];

let destination: [string, string, number] = ["Dhaka", "Chattogram", 3]

const user :{
    organization: 'PH'; // value => type : literal types
    firstName:string;
    middleName ?: string; //optional type
    lastName: string;
    isMarried ?: boolean
} = {
    organization: 'PH',
    firstName : 'Sayed',
    middleName : 'Anower',
    lastName: 'Rana',
    isMarried: true
}
// user.organization = 'PH2'

const user2 :{
    readonly organization: string; // access modifier
    firstName:string;
    middleName ?: string; //optional type
    lastName: string;
    isMarried ?: boolean
} = {
    organization: 'PH',
    firstName : 'Sayed',
    middleName : 'Anower',
    lastName: 'Rana',
    isMarried: true
}
// user2.organization = 'PH2'

const user3 :{
    organization: string; // changes 
    firstName:string;
    middleName ?: string; //optional type
    lastName: string;
    isMarried ?: boolean
} = {
    organization: 'PH',
    firstName : 'Sayed',
    middleName : 'Anower',
    lastName: 'Rana',
    isMarried: true
}
user3.organization = 'PH3'
