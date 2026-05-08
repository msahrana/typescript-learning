// spread operator
const friends = ["Rahim", "Karim"];

const schoolFriends = ["pintu", "chintu", "bulbul"];

const collegeFriends = ["Mr. Smart", "Mr very very smart"];

friends.push(...schoolFriends)
friends.push(...collegeFriends)
// console.log(friends);

const user = { name: "Rana", phoneNo: "01722445288" };

const otherInfo = { hobby: "outing", favouriteColor: "Green" };

const userInfo = { ...user, ...otherInfo };

// console.log(userInfo)

// rest opeartor
const sendInvite = (...friends:string[])=>{
    friends.forEach((friend:string)=>{
console.log(`Send invitation to ${friend}`)
    })
    
}
sendInvite("pintu", "cinthu", "bulbul", 'Rana', 'Sayed');