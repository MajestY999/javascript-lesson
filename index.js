//итерирование по объекту
const cities = {
  msk: {
    lt: 200,
    temp: 25,
  },
  spb: {
    lt: 100,
    temp: 20,
  },
};

let sumTemp = 0;
console.log(Object.keys(cities));
let citiesCount = Object.keys(cities).length;
// for (const city in cities) {//итерироваться по объекту
//   citiesCount++;
//   sumTemp += cities[city].temp;
// }

// console.log(sumTemp / citiesCount);

for (const city of Object.keys(cities)) { //итерироваться по ключам объекта
  sumTemp += cities[city].temp;
}


console.log(sumTemp / citiesCount);