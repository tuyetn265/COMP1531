const items = ['a', 'b', 'c', 'd', 'e'];

// prints 0, 1, 2, 3, 4
// for-in : index
for (const i in items) {        // i doesn't have to be const but should
  console.log(items[i]);
}

// prints a, b, c, d, e
// for-of : value
for (const item of items) {
  console.log(item);
}

console.log(items.includes('c'));
