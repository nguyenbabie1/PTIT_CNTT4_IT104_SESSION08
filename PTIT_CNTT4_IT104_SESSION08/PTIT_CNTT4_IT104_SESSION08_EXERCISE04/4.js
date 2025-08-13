"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
// Ví dụ sử dụng
const person = { name: "Nga", age: 17 };
const address = { city: "Hanoi", country: "Vietnam" };
const merged = mergeObjects(person, address);
console.log(merged);
// Output: { name: 'Taro', age: 20, city: 'Tokyo', country: 'Japan' }
//# sourceMappingURL=4.js.map