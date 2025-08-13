console.log("Bài 7: ");

function flatten<T>(arr: T[][]): T[] {
  const arrFlatten: T[] = [];
  arr.forEach((value: T[]) => {
    arrFlatten.push(...value);
  });
  return arrFlatten;
}

console.log(flatten([["apple", "banana"], ["cherry"], ["date", "elderberry"]]));
