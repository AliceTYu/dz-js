const addressLat = 6; //адрес назначения lat (например: 10)
const addressLong = 10; //адрес назначения long
const positionLat = 2; //текущее положение пользователя lat
const positionLong = 4; // текущее положение пользователя long

let adressX = addressLat - positionLat;
let adressY = addressLong - positionLong;

let answer = Math.sqrt(adressX ** 2 + adressY ** 2);

console.log(answer);
