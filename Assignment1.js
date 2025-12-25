"use strict mode";
// Q1
function convertAndAdd() {
  const str = "123";
  const num = Number(str) + 7;
  console.log(num);
}
//============================================
//Q2
function IsFalsy(value) {
  if (!value) {
    console.log("Invalid");
  }
}
//============================================
//Q3
function print_odd_numbers() {
  for (let i = 1; i <= 10; i += 2) {
    if (i % 2 !== 0) {
      console.log(i);
    }
  }
}
//========================================
//Q4
function return_even_numbers(arr) {
  const even_numbers = arr.filter((n) => n % 2 === 0);
  console.log(even_numbers);
}
//========================================
//Q5
function merge_arrays(arr1, arr2) {
  new_array = [...arr1, ...arr2];
  return new_array;
}
//========================================
//Q6
function weekday_name(num) {
  switch (num) {
    case 1:
      console.log("Sunday");
      break;
    case 2:
      console.log("Monday");
      break;
    case 3:
      console.log("Tuesday");
      break;
    case 4:
      console.log("Wednesday");
      break;
    case 5:
      console.log("Thursday");
      break;
    case 6:
      console.log("Friday");
      break;
    case 7:
      console.log("Saturday");
      break;
    default:
      console.log("Invalid number");
  }
}
//========================================
//Q7
function calcLength(arr) {
  const newArray = arr.map((element) => element.length);
  return newArray;
}
//========================================
//Q8
function IsDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    console.log("divisible by both");
  } else {
    console.log("not divisible by both");
  }
}
//========================================
//Q9
const square = (x) => x * x;
//========================================
//Q10
function destructureObject(obj) {
  const { name, age } = obj;
  console.log(`${name} is ${age} years old.`);
}
//========================================
//Q11
function sum(...numbers) {
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
}
//========================================
//Q12
function delayedSuccess() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
//========================================
//Q13
function Max(...args) {
  return Math.max(...args);
}
//========================================
//Q14
function returnKeys(obj) {
  return Object.keys(obj);
}
//========================================
//Q15
function SplitString(str) {
  return str.split(" ");
}



//TEST

//func1
//convertAndAdd();

//func2
//IsFalsy(0);

//func3
//print_odd_numbers(); //1 3 5 7 9

//func4
//numbers = [1, 2, 3, 4, 5];
//return_even_numbers(numbers);

//func5
//array1 = [1, 2, 3];
//array2 = [4, 5, 6];
//console.log(merge_arrays(array1, array2));

//func6
//weekday_name(2);

//func7
//words = ["a", "ab", "abc"];
//console.log(calcLength(words));

//func8
//const number = 15;
//IsDivisible(number);

//func9
//console.log(square(5));

//func10
//const person = { name: "Alice", age: 30 };
//destructureObject(person);

//func11
//console.log(sum(1, 2, 3, 4, 5));

//func12
//delayedSuccess().then((message) => console.log(message));

//func13
//console.log(Max(1, 5, 3, 9, 2));

//func14
//const sampleObj = { name: "John", age: 25 };
//console.log(returnKeys(sampleObj));

//func15
const sampleStr = "Hello World from JavaScript";
console.log(SplitString(sampleStr));
