console.log("Bài 4: ");

function user<T, U>(name: T, age: U): { name: T; age: U } {
  return { name, age };
}

const combined = user("Jiren", 19);

console.log(combined);
