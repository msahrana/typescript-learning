/**Constraint (constraint means strict rule deya) */
type TStudent = {
    id: number;
    name: string;
    dateOfBirth: string;
    class: number;
};
const addStudentToCourse = <T extends TStudent>(studentInfo: T) => {
    return {
        course: 'Next Level',
        ...studentInfo,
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
const student3 = {
    id: 121,
    name: 'Mr. X',
    dateOfBirth: '9/11/1982',
    class: 9,
    hasWatch: true,
};
const result = addStudentToCourse(student3);
console.log(result);

