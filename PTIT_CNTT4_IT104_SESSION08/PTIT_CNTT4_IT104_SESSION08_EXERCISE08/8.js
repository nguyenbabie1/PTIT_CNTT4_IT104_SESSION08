"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
function partialUpdate<T>(obj: T, updates: Partial<T>): T {
  return { ...obj, ...updates };
}
console.log(
  partialUpdate(
    { name: 'Alice', age: 30, job: 'Developer' },
    { age: 31 }
  )
);


console.log(
  partialUpdate(
    { name: 'Alice', age: 30, job: 'Developer' },
    { name: 'Bob', job: 'Designer' }
  )
);


//# sourceMappingURL=8.js.map