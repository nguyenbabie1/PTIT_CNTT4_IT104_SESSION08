"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
function flatten(arr) {
    const result = [];
    for (const subArr of arr) {
        for (const item of subArr) {
            result.push(item);
        }
    }
    return result;
}
// Test
console.log(flatten([[1, 2], [3, 4], [5, 6]]));
// [1, 2, 3, 4, 5, 6]
console.log(flatten([['apple', 'banana'], ['cherry'], ['date', 'elderberry']]));
//# sourceMappingURL=7.js.map