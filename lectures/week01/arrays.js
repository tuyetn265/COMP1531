// This is a array
const names = ['Hayden', 'Jake', 'Nick', 'Emily'];

// even though const, can still change values within 
// names points/is array, contents within can change (think array container)
// names is like bubble which is an array
// if change to names = ['array', 'change'] then this would be error

console.log(`1 ${names}`);
console.log(`2 ${names[0]}`);
names[1] = 'Jakeo';
names.push('Rani');
console.log(`3 ${names}`);          // quietly malloc things in the background for you

// arrays with loops
const items = ['a', 'b', 'c', 'd', 'e'];

let i = 0;
while (i < 5) {
  console.log(items[i]);
  i++;
}

for (let j = 0; j < 5; j++) {
  console.log(items[j]);
}

for (let k = 0; k < items.length; k++) {
  console.log(items[k]);
}

// arrays and functions
function getEvens(nums) {
    const evens = [];
    for (let i = 0; i < nums.length; i++) {
      // == : compare if value is the same 
      // === : compare if the type and value are the same
      if (nums[i] % 2 === 0) { 
        evens.push(nums[i]);
      }
    }
    return evens;
  }
  
  const allNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  console.log(getEvens(allNumbers));
