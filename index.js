/* Товары */
const car = {
  id: 1,
  weight: {
    kg: 1000,
  },
  brand: "Ford",
};

const chair = {
  id: 2,
  weight: {
    kg: 2,
  },
};

const paper = {
  id: 3,
  color: "red",
};
const warehouse = {
  goods: [],
  findGoodById: function (id) {
    return this.goods.find((g) => g.id === id);
  },
  addGood: function (good) {
    const existedGood = this.findGoodById(good.id);
    if (existedGood) {
      console.log("Этот товар уже есть  на складе");
      return;
    }
    this.goods.push(good);
  },
  getWeightKg: function () {
    return this.goods.reduce((acc, good) => {
      const kg = good.weight?.kg ?? 0;

      return acc + kg;
    }, 0);
  },
};

//1 найти по индетефикатору товаров, второй добавить товар в склад. и получить вес товара
warehouse.addGood(car);
// warehouse.addGood(chair);
// warehouse.addGood(paper);
console.log(warehouse.getWeightKg());
console.log(warehouse.findGoodById(1));
// console.log(warehouse.findGoodById(3));
console.log(warehouse.goods);
let findedItem = warehouse.findGoodById(6);
console.log(findedItem);
findedItem = warehouse.findGoodById(1);
console.log(findedItem);
const w = warehouse.getWeightKg();
console.log(w);
