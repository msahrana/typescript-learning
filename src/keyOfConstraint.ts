// constraint by keyof type operator
type TRichPeopleVehicle = {
    car: string;
    bike: string;
    cng: string;
};
type TMyVehicle1 = 'car' | 'bike' | 'cng'; // string lateral type (string type er moto achoron kore)
type TMyVehicle2 = keyof TRichPeopleVehicle;
const vehicle1: TMyVehicle1 = 'bike';
const vehicle2: TMyVehicle2 = 'cng';

type TUser = {
    id: number;
    name: string;
    address: {
        city: string;
    };
};
const user :TUser = {
    id: 222, // key: value
    name: 'Rana',
    address: {
        city: 'Rng',
    },
};

const myId1 = user.id;
const myId2 = user['id'];
const myName = user['name'];
const address = user['address'];
// console.log({ myId1, myId2, myName, address });

const getPropertyFromObj = <T>(obj: T, key: keyof T) => {
    return obj[key];
};
const product = {
  brand: "HP",
};

const student = {
  id: 123,
  class: "Nine",
};
const result1 = getPropertyFromObj(user, 'name');
console.log(result1);
const result2 = getPropertyFromObj(product, 'brand');
console.log(result2);
const result3 = getPropertyFromObj(student, "id");
console.log(result3)