const userFullName = "Вася Пупкин Васильевич";
// из строки в массив
console.log(userFullName.split(" "));
const [firstName, familyName, lastName] = userFullName.split(" ");
console.log(firstName);
console.log(familyName);
console.log(lastName);


//из массива в строку
const arr = ["Ты", "Знаешь", "JS"];
console.log(arr.join(' '));
