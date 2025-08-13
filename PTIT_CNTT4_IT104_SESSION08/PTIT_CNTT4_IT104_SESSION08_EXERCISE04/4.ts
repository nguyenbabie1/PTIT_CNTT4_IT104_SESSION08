function mergeObjects<T,U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

// Ví dụ sử dụng
const person = { name: "Nga", age:17 };
const address = { city: "Hanoi", country: "Vietnam" };

const merged = mergeObjects(person, address);

console.log(merged);
// Output: { name: 'Taro', age: 20, city: 'Tokyo', country: 'Japan' }
