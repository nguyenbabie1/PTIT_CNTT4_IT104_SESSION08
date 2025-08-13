function findFirstEven<T>(
    arr: T[], 
    predicate: (item: T) => boolean
): T | undefined {
return arr.find(item => {
    if (typeof item === "number" && item % 2 === 0) {
        return predicate(item);
    }
    return false;
});
}
const numbers = [1, 3, 5, 8, 10, 12];
const result = findFirstEven(numbers, num => num > 8);
console.log(result); // Output: 10
