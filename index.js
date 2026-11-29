const str = "Вася Пупкин";
console.log(str.includes("а"));
console.log(str.startsWith("В"));
console.log(str.endsWith("н"));
console.log(new String("Вася Пупкин").includes("а"));

console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.replace("В", "Ф"));
console.log(str.replaceAll("а", "и")); // не меняют нас основной элемент то есть оставляя его первоначальный и исходный вид
console.log(str.replace(/a/g, "и"));
const str2 = " Вася Пупкин    \n";
console.log(str2);
console.log(str2.trim()); //есть еще start и  end
