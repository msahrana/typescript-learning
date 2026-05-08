// object destructuring
const user = {
  id: 1234,
  name: {
    firstName: "Sayed",
    middleName: "Anower",
    lastName: "Rana",
  },
  gender: "Male",
  favouriteColor: "Green",
};
//const myFavouriteColor = user.favouriteColor
//const myMiddleName = user.name.middleName

const {
  favouriteColor,
  name: { middleName: myMiddleName },
} = user;
console.log(myMiddleName);

// array destructuring
const friends = ["karim", "Rahim", "Mahim"];

const [, , myBestFriend] = friends;

console.log(myBestFriend);
