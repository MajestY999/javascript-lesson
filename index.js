/*
Реализовать методы увеличения и уменьшения баланса,
 при котором каждая операция  сохраняется в массив operations в виде {
reason: 'оплата налогов', sum: -100}. 
Возвращает true, если успешно и false, если не хватает баланса. 
Так же реализовать метод вывода числа операций по кошельку 
*/

const wallet = {
  balance: 0,
  operations: [],
  sum: function (reason, sum) {
    this.balance += sum;
    this.operations.push({ reason: reason, sum: sum });
    return true;
  },

  decrease: function (reason, sum) {
    if (this.balance < sum) {
      console.log("Недостаточно средств");
      return false;
    }
    this.balance -= sum;
    this.operations.push({ reason: reason, sum: -sum });
    return true;
  },
  lengthOperations: function () {
    return this.operations.length;
  },
};

console.log(wallet.sum("Пополнение баланса", 1500));
console.log(wallet.decrease("Покупка месячного проездного", 750));
console.log(wallet.balance);
console.log(wallet.lengthOperations());
console.log(wallet.operations);
