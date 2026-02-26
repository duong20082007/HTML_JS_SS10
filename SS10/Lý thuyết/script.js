let array = [];
console.log(typeof array);;
// Array ()
// Object : 
// Thuộc tính (key - tên của thuộc tính : value - giá trị của thuộc tính)

// Khởi tạo Object 
let person = {};
let person_v2 = {
    id: 0,
    fullName: "Duong",
    age: 19,
    sex: "Male",
};

// CRUD: Create - Read - Update - Delete 
// Read

// Dot notation với Bracket notation 
// Cách 1: Dot notation 
console.log(`Tên của bạn là: ${person_v2.fullName}`);

// Cách 2: Bracket notation 
console.log(`Tên của bạn theo cách 2 là: ${person_v2["full name"]}`);
// Create 
person_v2.email = "duong20082007@gmail.com";
person_v2.hadleSay = () => {
    console.log("Xin chào các bạn");
}
console.log(person_v2.hadleSay());

// Update
person_v2.age = 18;

// Delete
delete person_v2.fullName
console.log(person_v2);

let animalDog = {
    name: "LU",
    age: 2,
};
let person_v3 = {
    email: "cute@gmail.com"
}

let animalCat = {
    ...animalDog,
    ...person_v3,
    age: 3,
    id: 0,
} 

// Array Object 
const players = [
    { id: 0, name: "Dương", age: 19, goals: 0},
    { id: 1, name: "Bệu", age: 19, goals: -1},
];

// In ra màn hình các cầu thủ ghi bàn phản lưới nhà (goal < 0)
// Hiển thị ra theo format: Tên - số bàn phản lưới 
let listPlayer = players.filter((player) => {
    return player.goals < 0;
});
listPlayer.forEach((player) => {
    console.log(`${player.name} - ${player.goals}`);
});

// Object Lồng 
let person_max = {
    id: 1,
    fullName: {
        firstName: "Trần Tùng",
        lastName: "Dương",
    },
}
console.log(person_max.fullName.firstName);

// Duyệt qua Object 
Object.keys(person_v2); // In ra tất cả các key 
Object.values(person_v2); // In ra tất cả các values 
Object.entries(person_v2); // Tách key và value thành từng mảng riêng biệt 

for(const [key, value] of Object.entries(person_v2)){
    console.log(key, value);
}
