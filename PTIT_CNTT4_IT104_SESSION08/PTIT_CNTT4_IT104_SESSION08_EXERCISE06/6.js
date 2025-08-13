"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
function findElement(arr, value) {
    for (const item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
}
const numbers = [1, 2, 3, 4, 5];
console.log(findElement(numbers, 3));
console.log(findElement(numbers, 10));
const names = ["Nguyen", "Nga", "Trang"];
console.log(findElement(names, "Nga"));
console.log(findElement(names, "Trang"));
//# sourceMappingURL=6.js.map