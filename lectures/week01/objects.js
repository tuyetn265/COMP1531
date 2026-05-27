const student = {
    name: 'Emily',
    score: 99,
    rank: 1,
  };
  // put comma after every element
  
  // accessing elements of an object
  console.log(student);
  console.log(student.name);
  console.log(student.score);
  console.log(student.rank);
  
  student.height = 159;
  student.rank = 2;
  console.log(student);

// object properties
const userData = {
    name: 'Sally',
    age: 18,
    height: '187cm',
  };
   
  const keys = Object.keys(userData);
  const entries = Object.entries(userData);
  const values = Object.values(userData);
   
  console.log(keys);
  console.log(entries);
  console.log(values);

  // entry is like each smaller list in the bigger list
  for (const entry of Object.entries(userData)) {
    console.log(`Key ${entry[0]} = ${entry[1]}`);
  }
