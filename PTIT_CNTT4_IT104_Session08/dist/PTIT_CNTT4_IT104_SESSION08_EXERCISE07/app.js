"use strict";
console.log("Bài 7: ");
function flatten(arr) {
    const arrFlatten = [];
    arr.forEach((value) => {
        arrFlatten.push(...value);
    });
    return arrFlatten;
}
console.log(flatten([["apple", "banana"], ["cherry"], ["date", "elderberry"]]));
