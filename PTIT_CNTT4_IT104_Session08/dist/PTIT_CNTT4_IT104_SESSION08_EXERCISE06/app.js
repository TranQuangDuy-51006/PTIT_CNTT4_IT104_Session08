"use strict";
console.log("Bài 6: ");
function findElement(arr, value) {
    return arr.find((element) => value === element);
}
console.log(findElement([1, 3, 5, 2, 6], 5));
