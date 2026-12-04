const cities = {
  msk: {
    temp: {
      celcius: 25,
    },
  },
  spb: {},
};
const city = "spb";
// if (cities[city] != undefined && cities[city] != undefined) {
//   console.log(cities[city].temp.celcius);
// }

console.log(cities[city]?.temp?.celcius); //если вдруг нет температуры то тогда весь объект будет undefined
