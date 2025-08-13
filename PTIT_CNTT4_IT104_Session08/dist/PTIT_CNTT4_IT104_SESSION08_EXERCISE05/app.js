"use strict";
console.log("Bài 5: ");
function numbers(arr) {
    return arr.find((value) => typeof value == "number" && value % 2 === 0);
}
console.log(numbers([9, 1, 3, 8, 7, 6]));
