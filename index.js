const  user = {
  name: "Вася",
  age: 40,
  city: "Moscow",
};

const { age, ...userWithouAge } = user;


const additionalData = {
  skills: ["Разработка", "Дизайн"],
  creditCard: "2342-2345-2734-2356",
};
user.test = '123'

// user = {
//   ...user,
//   ...additionalData,
// };


console.log(user);
