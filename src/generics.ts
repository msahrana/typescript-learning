//dynamically generalize: Generic

const friends1: string[] = ['Mr. X', 'Mr. Y', 'Mr. Z'];
const friends2: Array<string> = ['Mr. X', 'Mr. Y', 'Mr. Z'];

const rollNumbers1: number[] = [4, 7, 11];
const rollNumbers2: Array<number> = [4, 7, 11];

const isEligibleList1: boolean[] = [true, false, true];
const isEligibleList2: Array<boolean> = [true, false, true];

/** Generics */
// 1. array by Generics
type GenericArray<T> = Array<T>;
const friends3: GenericArray<string> = ['Mr. X', 'Mr. Y', 'Mr. Z'];
const rollNumbers3: GenericArray<number> = [4, 7, 11];
const isEligibleList3: GenericArray<boolean> = [true, false, true];

type Coordinates<X, Y> = [X, Y];
const coordinates1: Coordinates<number, number> = [20, 30];
const coordinates2: Coordinates<string, string> = ['20', '30'];

// 2. array with object by Generics
type User = { name: string; age: number };
const userList: GenericArray<User> = [
    {
        name: 'Rana',
        age: 44,
    },
    {
        name: 'Mony',
        age: 32,
    },
];

/** Generic Interface */
interface IDeveloper<T, X = null> {
    name: string;
    salary: number;
    device: {
        brand: string;
        model: string;
        releasedYear: string;
    };
    smartWatch: T;
    bike?: X;
}

interface IBrandCharaWatch {
    heartRate: string;
    stopwatch: boolean;
}

interface IAppleWatch {
    heartRate: string;
    callSupport: boolean;
    calculator: boolean;
    AiFeature: boolean;
}

const poorDeveloper: IDeveloper<
    IBrandCharaWatch,
    { brand: 'Yamaha'; engineCapacity: '200cc' }
> = {
    name: 'Mr. Poor',
    salary: 20,
    device: {
        brand: 'lenovo',
        model: 'A21',
        releasedYear: '2010',
    },
    smartWatch: {
        heartRate: '200',
        stopwatch: true,
    },
};

const richDeveloper: IDeveloper<IAppleWatch> = {
    name: 'Mr. Rich',
    salary: 100,
    device: {
        brand: 'hp',
        model: 'X34',
        releasedYear: '2050',
    },
    smartWatch: {
        heartRate: '200',
        callSupport: true,
        calculator: true,
        AiFeature: true,
    },
    bike: null,
};

const add = (num1: number, num2: number = 0) => num1 + num2;
add(2);

/** Generic function */
//1. By function
const createArrayWithString = (value: string) => [value];
const createArrayWithNumber = (value: number) => [value];
const createArrayWithUserObj = (value: { id: number; name: string }) => [value];
const createArrayWithGenerics = <T>(value: T) => [value];
const arrString1 = createArrayWithString('Apple');
const arrNumber1 = createArrayWithNumber(222);
const arrObj1 = createArrayWithUserObj({ id: 101, name: 'Next Level' });
const arrString2 = createArrayWithGenerics('Apple'); //by generics => Best
const arrNumber2 = createArrayWithGenerics(222); //by generics => Best
const arrObj2 = createArrayWithGenerics({ id: 101, name: 'Next Level' }); //by generics => Best

//2. By tuple
const createArrayWithTuple1 = (value1: string, value2: string) => [
    value1,
    value2,
];
const createArrayWithTuple2 = (value1: number, value2: number) => [
    value1,
    value2,
];
const createArrayWithTuple3 = (value1: string, value2: number) => [
    value1,
    value2,
];
const createArrayTupleWithGenerics = <X, Y>(value1: X, value2: Y) => [
    value1,
    value2,
];
const result1 = createArrayTupleWithGenerics(222, 'Rana');
const result2 = createArrayTupleWithGenerics('Sayed', 'Rana');
const result3 = createArrayTupleWithGenerics(222, 111);
const result4 = createArrayTupleWithGenerics(222, { name: 'Mony' });

// spreed kora
const addStudentToCourse = <T>(studentInfo: T) => {
    return {
        course: 'Next Level',
        ...studentInfo,
        isAdmin: false
    };
};
const student1 = {
    id: 111,
    name: 'Rana',
    hasPen: true,
};
const student2 = {
    id: 222,
    name: 'Mony',
    hasCar: true,
    isMarried: true,
};
const res1 = addStudentToCourse(student1);
console.log(res1);
const res2 = addStudentToCourse(student2);
console.log(res2);
