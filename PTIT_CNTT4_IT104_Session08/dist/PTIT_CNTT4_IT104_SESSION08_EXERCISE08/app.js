"use strict";
console.log("Bài 8: ");
function partialUpdate(obj, updates) {
    return Object.assign(Object.assign({}, obj), updates);
}
console.log(partialUpdate({ name: "Alice", age: 30, job: "Developer" }, { age: 300 }));
