console.log("Bài 3: ");

function reverseArray<T>(arr: T[]): void {
  console.log(arr.slice().reverse());
}

reverseArray([1, 2, 3]);
reverseArray(["a", "b", "c"]);
