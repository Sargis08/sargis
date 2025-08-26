// const medium = 1200
// const firstEmployee = 1500
// const secondEmployee = 900
// const thirdEmployee = medium * 3 - (firstEmployee + secondEmployee) 
// console.log(thirdEmployee)

// let a = 4 + 4
// switch (a){
// case 5:
// console.log("not enough")
// break;
// case 8:
// console.log("right on target")
// case 9:
// console.log("not true")
// default:
// console.log("try again")
// }


// let printDayOfWeek = 1
// switch(1) {
// case 1:
//     console.log("monday")
//     break;
//     case 2:
//         console.log("tuesday")
//         break;
//         case 3:
//             console.log("wednesday")
//             default:
//             console.log("incorrect input")}


// let age = 25
// if(age > 18){
//     console.log("hello")}
// else {console.log("bye baby")}


// let a =(20)
// let b = ("ha")
// let c =("che")
// if (a>=18) {
//   console.log(b);
    
// }else{
//     console.log(c);
    
// }


// let cost =(1200)
// let selling =(1040)
// let profit = selling-cost
// let loss = cost-selling
// if(selling === cost) {
//     console.log("no profit and no loss")
// }
// else{ console.log(profit,loss)}


// let number = 6
// let result = number > 0 ? "yes" : "no"
// console.log(result)


// const a = -12
// const b = 9
// const c = 6
// let isInside = ("in bounds")
// if(c > a && c < b) 
//     console.log(isInside)


// let n = 5
// let result = ""
// for(let i = 1; i <= n; i++){
//     result +=i
// }
// console.log(result)

// for (let i = 0; i < 3; i++) {
//     console.log(i); 
//   }

// for (let i = 0; i <= 10; i++) {
//     if (i % 2 == 0) continue; 
//     console.log(i); 
//   }

// let number = 0
// if(number > 0 && number < 0)
//     console.log("no")
// else if(number === 0)
//     console.log("yes")

// let number = 123

// if (number % 2 === 0) {
//   console.log("even");
// } else {
//   console.log("odd");
// }

// let number = 21
// if(number / 7 && 3 === 0){
//     console.log("21 is a multiple of 3 and 7")
// }else {console.log("no")}

// let n = 100
// let sum = 0
// for (let i = 1; i <= n; i++){
//     sum += i
// }console.log(sum)

// let number = 5567
// let sum = 0;

// while (number > 0) {
//   sum += number % 10; 
//   number = Math.floor(number / 10); 
// }

// console.log(sum);

// let num = 895796;
// let n = num;
// let last = n % 10;
// let first;
// let pow = 1;

// while (n >= 10) {
//   n = Math.floor(n / 10);
//   pow *= 10;
// }
// first = n;

// let middle = Math.floor((num % pow) / 10);


// let result = last * pow + middle * 10 + first;

// console.log(result);

// let num = 31

// let str = num.toString();

// if (str.length === 1) {
//   console.log(num); 
// } else {
//   let first = str[0];
//   let last = str[str.length - 1];
//   let middle = str.slice(1, -1); 

//   let result = last + middle + first;
//   console.log(result); 
// }

// const number = 31
// const strOfNumber = number.toString()
// const firstDigit = strOfNumber[0]
// const lastDigit = strOfNumber.at(-1)
// const midPart = ''
// for(let idx = 1; idx < strOfNumber.length -1; idx++) {
//     midPart += strOfNumber [idx]
// }
// const result = +(lastDigit + midPart + firstDigit)
// console.log(result)


// let n = 7
// let result = '';
// for(let i = 1; i <= n; i++) {
//     result += i;
// if(i < n) {
//     result += ', ';
//   }
// }
// console.log("'" + result + "'");


// let n = 10;
// let result = '';

// for (let i = 1; i <= n; i++) {
//   result += i;
//   if (i < n) {
//     result += ', ';
//   }
// }

// console.log("'" + result + "'");

// let n = 4
// let b = 3

// let result = 1
// for(let i = 0; i < b; i++) {
//     result *= n
// }
// console.log(result)


// let num = 401;
// let isPrime = true;

// if (num <= 1) {
//   isPrime = false;
// } else {
//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }
// }

// console.log(isPrime ? "yes" : "no");






// let n = 8;
// let result = "";

// for (let i = 1; i <= n; i++) {
//   for (let j = 1; j <= i; j++) {
//     result += j + " "; 
//   }
//   result += "\n";  
// }

// console.log(result);

// let num = 3565551
// let count = 0;        

// while (num > 0) {     
//   count++;            
//   num = Math.floor(num / 10); 
// }

// console.log(count);  

// let number = 13

// let a = 0, b = 1;
// let index = 0;
// let found = false;

// while (a <= number) {
//     if (a === number) {
//         console.log(`Տարր ${number}-ը գտնվել է ${index} ինդեքսում`);
//         found = true;
//         break;
//     }
//     let c = a + b;
//     a = b;
//     b = c;
//     index++;
// }

// if (!found) {
//     console.log("տարրը բացակայում է");
// }

// let number = 153

// let max = -Infinity;
// let min = Infinity;

// for (let i = 0; i < number.length; i++) {
//     let nshan = parseInt(number[i]);

//     if (nshan > max) {
//         max = nshan;
//     }

//     if (nshan < min) {
//         min = nshan;
//     }
// }

// let tarberutyun = max - min;


// console.log("+ tarberutyun +");


// let lyubimayaDabavka = "peperoni"
// let vtorayaLyubimayaDabavka = "sosiski"
// let shikarnayaPicca = lyubimayaDabavka + " i " + vtorayaLyubimayaDabavka
// console.log(shikarnayaPicca)


// let axporTariq = 11
// let qrojTariq = 13
// let axperneriEvQreriQanaky = 2
// let mijinTariq = (axporTariq + qrojTariq) / axperneriEvQreriQanaky
// console.log(mijinTariq)

// let imTariqy = 17
// let mama = 42
// let papa = 51
// let mecQur = 21
// let poqrQur = 19
// let mijinTariq = ((imTariqy + mama + papa + mecQur + poqrQur) / 5)
// console.log(mijinTariq)


// let number = 123
// if(number % 2 === 0) {
//     console.log(odd)
// }
// else {
//     console.log("even")
// }

// let number = 21
// if(number % 3 === 0 && number % 7 === 0) {
//     console.log("21 is a multiple of 3 and 7")
// } 
// else {
//     console.log("21 is not a multiple of 3 and 7")
// }


// let a = 45
// let b = 26
// let c = 78
// let first,second,third
// if (a <= b && a <= c) {
//     first = a;
//     if (b <= c) {
//       second = b;
//       third = c;
//     } else {
//       second = c;
//       third = b;
//     }
//   } else if (b <= a && b <= c) {
//     first = b;
//     if (a <= c) {
//       second = a;
//       third = c;
//     } else {
//       second = c;
//       third = a;
//     }
//   } else {
//     first = c;
//     if (a <= b) {
//       second = a;
//       third = b;
//     } else {
//       second = b;
//       third = a;
//     }
//   }
  
//   console.log(first + ", " + second + ", " + third);

// let month = 5;

// switch (11) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     console.log("31 days");
//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("30 days");
//     break;
//   case 2:
//     console.log("28/29 days");
//     break;
//   default:
//     console.log("11");
// }

//  const array = [1,2,3,4,5]
//  console.log(array.length)

// const array = [1, 5, 6, -5, 30, 10, 25]
// const output = []

// for (let i = 0; i < array.length; i++) {
//   output.push(array[i] * 2);
// }

// console.log(output)

// let array = [10, 25, 16, -5, 30, 15, 24]
// let number = 16
//  let result = []
//  for(i = 0; i < array.length;i++){
// if(array[i] > number) {
//     result.push(array[i])
// }
//  }
//  console.log(result)

// let array = [45, 12, 3, 6, 17, 0]
// let odds = []
// let evens = []
// for(i = 0;i < array.length;i++){
//     if(array[i] % 2 === 0)
//         evens.push(array[i])
//     else{
//         odds.push(array[i])
//     }
// }
// console.log(odds)
// console.log(evens)

// const arr = [1, 3, 5, 7, 9];
// const target = 7;

// let index = -1;

// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === target) {
//     index = i;
//     break;
//   }
// }

// console.log(index);


// const word = "pencil"
// const list = ["licnep", "circular", "pupil", "nilcpe", "leppnec" ]

// const sorted = str => str.split('').sort().join('')

// const result = list.filter(item => sorted(item) === sorted(word))

// console.log(result) 

// const sentence = "Keep your friends close, but your enemies closer.";  
// const words = [];     
// let word = "";        

// for (let i = 0; i < sentence.length; i++) {
//   const char = sentence[i]; 

 
//   if (char !== ' ' && char !== ',') {
//     word += char;
//   } 
 
//   else if (word !== "") {
//     words.push(word); 
//     word = "";        
//   }
// }

//   words.push(word); 


// console.log(words); 



// const sentence = "May the _ _ _ _.";
// const words = ["Force", "be", "with", "you"];

// let index = 0;
// let result = "";

// for (let i = 0; i < sentence.length; i++) {
//   const char = sentence[i];

//   if (char === "_") {
//     result += words[index];  
//     index++;
//   } else {
//     result += char;  
//   }
// }

// console.log(result);




// let arr = [8, 0, 1, "hey", 12, 5 , "true", 2, null, 7, 3]
// let evens = []
// let odds = []

// for(i = 0;i < arr.length;i++){
//     const el = arr[i]

// if(typeof el === 'number' && !isNaN(el)){
//     if(el % 2 === 0){
//         evens.push(el)
//     }
//     else{
//         odds.push(el)
//     }
//   }
// }
// let result = odds.concat(evens)
// console.log(result)


// let arr = [1, '10', 'hi', 2, 3]
// let num = 0
// let str = 0

// for(let i = 0;i < arr.length; i++){
//   const el = arr[i]


//   if(typeof el === 'number') {
//     num++
//   }
//   else if(typeof el === 'string'){
//     str++
//   }
// }
//   console.log(`numbers: ${num},strings: ${str}`)

// let arr = ["anymore", "raven", "me", "communicate"]
// let minStr = arr[0]
// let maxStr = arr[0]
// for(let i = 0;i < arr.length; i++) {
//     if(arr[i].length < minStr.length){
//         minStr = arr[i]
//     }
//     if(arr[i].length > maxStr.length){
//         maxStr = arr[i]
//     }
// }
// const sum = maxStr.length + minStr.length
// console.log(sum)

// let arr = [45, 12, 3, 6, 17, 0]
// let odds = []
// let evens = []
// for(let i = 0;i < arr.length;i++){
//  if(arr[i] % 2 === 0)
//     evens.push(arr[i])
// else{
//     odds.push(arr[i])
// }
// }
// console.log(odds)
// console.log(evens)



// const person = {
//     firstName: "Hovhannes",
//     lastName: "Kocharyan",
//     age: 26,
//     hasWife: true,
//   };

//   let isMarried = person.hasWife ? "married" : "not married"

//   console.log(`hello,my name is ${person.firstName},i am ${person.age} years old and i am ${isMarried}`)


// const users = [
//   {username : "Yuri Gagarin",
//     lang : "ru",
// },
// {
//   username: "Nil Armstrong",
//   lang: "ENG",
// },
// ]

// const newUsers = []

// for(let i = 0; i < users.length; i++){
// const username = users[i].username
// const obj = {}
// obj[username] = username.length
// newUsers.push(obj)
// }

// console.log(newUsers)

// let array = [ 
//   { gender: "male", name: "Bolo", age: 25 }, 
//   { gender: "male", name: "Samo", age: 8 }, 
//   { gender: "female", name: "Lolo", age: 25 }, 
//   { gender: "female", name: "Lilo", age: 7 }, 
//   { gender: "male", name: "Hakobik", age: 3 }, 
//   { gender: "female", name: "Laura", age: 32 }, 
//   { gender: "male", name: "Karen", age: 18 }, 
// ];

// let newArray = []
// for(let i = 0;i < array.length; i++){
//   if(array[i].age >= 18) {
//     newArray.push({name: array[i].name})
//   }
// }
// console.log(newArray)

// let array = [ 
//   { gender: "male", name: "Bolo", age: 25 }, 
//   { gender: "male", name: "Samo", age: 8 }, 
//   { gender: "female", name: "Lolo", age: 25 }, 
//   { gender: "female", name: "Lilo", age: 7 }, 
// ];

// let male = []
// let female = []

// for(let i = 0;i < array.length; i++){
//   if(array[i].gender === "male"){
//     male.push(array[i])
//   }
//   else if
//     (array[i].gender === "female"){
//     female.push(array[i])
//   }
// }
// console.log("male", male)
// console.log("female", female)

// const player1 = "paper"
// const player2 = "scissors"
//  const player1win = {
//   rock : "scissors",
//   scissors : "paper",
//   paper : "rock"
//  }


// if(!player1win.hasOwnProperty([player1]) || !player1win.hasOwnProperty([player2])) {
//   console.log("invalid input, enter correct value")
//  } else if (player1 === player2){
//     console.log("draw, enter new values")
//   }
// else if(player1win[player1] === player2){
//   console.log("player1 win.")
// }else{
//   console.log("player2 win.")
// }
 



// function getAnswer(a, b, operator) {
//   const operations = {
//     '+': (x, y) => x + y,
//     '-': (x, y) => x - y,
//     '*': (x, y) => x * y,
//     '/': (x, y) => y !== 0 ? x / y : 'undefinde'
//   };
//   return operations[operator]
//     ? operations[operator](a, b)
//     : 'undefined';
// }

// console.log(getAnswer(5,8, '+'))

// let str = "hvjhdc25hbd1.--5"
// const isDigit = function(char){
//   return !Number.isNaN(+char)
// }
// function largestNumbers(string){
//   const array = []
//   let current = ""
//  for(let i = 0;i < string.length;i++){
//     if(isDigit(string[i]))
//       current+= string[i]
//     else if(string[i]=== "-" && isDigit(string[i+1])){
//       array.push(+current)
//       current = "-"
//     }
//     else {if(current)
//       array.push(+current)
//       current = ""
//     }
//   }
//   if(current) 
//     array.push(+current)
//   return array
// }
// function getSumOfNumbers(array = []){
//   let sum = 0
//   for(let i = 0;i < array.length;i++){
//     sum += array[i]
//   }
//   return sum
// }
// let arr = largestNumbers(str)
// console.log(getSumOfNumbers(ar


// function VALODIK(Prisoner) {
//   return Prisoner
//     .split(' ')                         
//     .map(word => word[0].toUpperCase())
//     .join('');  
// }
// console.log(VALODIK('my name is sargis'))

// function romanInt(roman){
// let obj = {
//   I:1,
//   V:5,
//   X:10,
//   L:50,
//   C:100,
//   D:500,
//   M:1000
// }
// let total = 0

// for(let i = 0;i < roman.length;i++){
//   const current = obj[roman[i]];
//   const next = obj[roman[i + 1]];
//   if (next > current) {
//     total += next - current;
//     i++; 
//   } else {
//     total += current;
//   }
// }
// return total;
// }
// console.log((romanInt("VII")))

// function evenDigitNumbers(start ,end){
// const result = []
// for (let num = start; num <= end; num++) {
//   const allEven = num.toString().split('').every(digit => Number(digit) % 2 === 0)                                                            
//   if (allEven) {
//     result.push(num);
//   }
// }
// return result.join(`,`);
// }

// console.log(evenDigitNumbers(22,42)); 



// task 3

// function scrabbleScore(word) {
//   let scores = [
//     "",                     
//     "aeioulnrst",          
//     "dg",                  
//     "bcmp",                
//     "fhvwy",               
//     "k",                   
//     "jx",                   
//     "qz"                    
//   ];

//   let score = 0;
//   word = word.toLowerCase(); 

//   for (let letter of word) {
//     for (let i = 1; i < scores.length; i++) {
//       if (scores[i].includes(letter)) {
//         score += i;
//         break;
//       }
//     }
//   }

//   return score;
// }


// console.log(scrabbleScore("samo")); 


// function getUserNames(users) {
//   return users.map(user => user.username);
// }

// const users = [
//   { username: "valodik", lang: "ru" },
//   { username: "hakobik", lang: "ENG" }
// ];

// console.log(getUserNames(users));




// function getNumbers(numbers){
//   return numbers.filter(item => typeof item === 'number' && !isNaN(item))
// }
// const numbers = [1, 2, "a", true, {}, undefined, 55, false, "hi", null, 166,
//   NaN]
//   console.log(getNumbers(numbers))



//  task 8
// function filterRuUsername(users){
//   return users.filter(users => users.lang !== "ru")
// }
// const users = [
//   {
//   username: "Yuri Gagarin",
//   lang: "ru",
//   },
//   {
//   username: "Nil Armstrong",
//   lang: "ENG",
//   },
//   ];


//   console.log(filterRuUsername(users))


// task 6

// function evenDigitNumbers(start, end) {
//   const result = [];
//   for (let num = start; num <= end; num++) {
//     const allEven = num
//       .toString()
//       .split('')
//       .every(digit => Number(digit) % 2 === 0);
//     if (allEven) {
//       result.push(num);
//     }
//   }
//   return result.join(',');
// }
// // Пример:
// console.log(evenDigitNumbers(19, 42))


// task 5
// const users = [
//   {
//   username: "Yuri Gagarin",
//   lang: "ru",
//   },
//   {
//   username: "Nil Armstrong",
//   lang: "ENG",
//   },
//   ];

//   function getUsernameLengths(usersArray) {
//     return usersArray.map(user => user.username.length);
//   }
  
//   console.log(getUsernameLengths(users));


// task 6
// function parseInteger(arr) {
//   return arr.map(str => {
//     const num = parseInt(str,10)
//     return isNaN(num) ? null : num
//   })
// }
// console.log(parseInteger(["1", "px","2323"]))



// function myMap(array,cb){
//   result=[]
//   for(let i = 0;i < array.length;i++){
//     result.push(cb(array[i],i,array))
//   }
//   return result
// }



// function myFilter(array,cb){
//   result = []
//   for(let i = 0;i < array.length;i++){
//     if(cb(array[i],i,array)){
//       result.push(array[i])
//     }

//   }
//     return result
// }

// let number = 78756
// let lastDigit = number % 10
// console.log(lastDigit)

// let number = 8
// let isNegative = number < 0
// console.log(isNegative)

// let c = 25
// let f = c * 1.8 + 32
// console.log(f)

// let number = -4
// if(number >= 0) {
//     console.log("No")
// }
// else{console.log("Yes")}

// let number1 = -12
// let number2 = 9
// let number3 = 13
// if(number3 > number1 && number3 < number2){
//     console.log('in bounds')
// }
// else{console.log('out of bounds')}

// let num = 59
// let sum = 0
// for(let i = 0; i <= num; i++){
//     sum += i
// }
// console.log(sum)

// const digit = 8
// const number3 = 45689;
// let found = false;
// for (let num = number3; num > 0; num = Math.floor(num / 10)) {
//   let lastDigit = num % 10;//
//   if (lastDigit === digit) {
//     found = true;
//     break;
//   }
// }
// console.log(found ? 'Yes' : 'No');


// 3.1
// let obj = {
//    Firstname:'John',
//    Lastname:'Joe',
//    age: '30',
//    toString() {
//     return `Name: ${obj.Firstname} ${obj.Lastname} valer hopar: ${obj.age}`
//    }
//    }
// console.log(String(obj))

// const obj = {
//     prise:1000,
//     valueOf(){
//         return obj.prise

//     }
// }
// console.log(obj + 500)


// let obj = {
//     day:"18",
//     month:"08",
//     year:"2024",
//    toString(){
//     return `${obj.day}/${obj.month}/${obj.year}`
//    }
// }
// console.log(String(obj))

// let arr = [1,2,3,6,7,9,11]

// function foundLargestNumber(arr){
//     let max = arr[0]
//     for(let i = 1;i < arr.length;i++){
// if(arr[i] > max){
//    max = arr[i]
// }
//     }
//     return max
// }
// console.log(foundLargestNumber)

// function countVowels(str) {
//   str = str.toLowerCase();
  
//   let count = 0;
//   const vowels = ['a', 'e', 'i', 'o', 'u'];

//   for (let char of str) {
//     if (vowels.includes(char)) {
//       count++;
//     }
//   }
  
//   return count;
// }
// console.log(countVowels('Hello word'))


// const payments = [
// {
// studentId: 1, 
// studentName: "John Doe", 
// payedAmount: 1600, 
// year: 2020, 
// },
// {
// studentId: 1, 
// studentName: "John Doe",
// payedAmount: 1500,
// year: 2021
// },
// {
// studentId: 1, 
// studentName: "John Doe",
// payedAmount: 1400,
// year: 2022
// },
// {
// studentId: 1, 
// studentName: "John Doe",
// payedAmount: 1300,
// year: 2023
// },
// {
// studentId: 2, 
// studentName: "Lu Kang",
// payedAmount: 1500,

// year: 2020
// },
// {
// studentId: 2, 
// studentName: "Lu Kang",
// payedAmount: 1400,
// year: 2021
// },
// {
// studentId: 2, 
// studentName: "Lu Kang",
// payedAmount: 1300,
// year: 2023
// },
// {
// studentId: 2, 
// studentName: "Lu Kang",
// payedAmount: 1200,
// year: 2023
// }
// ];

// const maxPayment = Math.max(...payments.map(({ payedAmount }) => payedAmount));
// console.log("Max payment:", maxPayment);

// // 2. Sum of all payments
// const totalPayments = payments.reduce((sum, { payedAmount }) => sum + payedAmount, 0);
// console.log("Total sum of payments:", totalPayments);

// // 3. Count of all payments > 1500
// const countOver1500 = payments.filter(({ payedAmount }) => payedAmount > 1500).length;
// console.log("Payments > 1500:", countOver1500);

// // 4. Average of all payments
// const averagePayment = totalPayments / payments.length;
// console.log("Average payment:", averagePayment);

// // 5. Sum by student
// const paymentsByStudent = Object.values(
//   payments.reduce((acc, { studentId, studentName, payedAmount }) => {
//     if (!acc[studentId]) {
//       acc[studentId] = { studentId, studentName, totalPayed: 0 };
//     }
//     acc[studentId].totalPayed += payedAmount;
//     return acc;
//   }, {})
// );

// console.log("Payments by student:", paymentsByStudent);






function createCounter(){
   let count = 1
   return function () {
    count++
    return count
   }
   
}
const counter = createCounter()

console.log(counter())
console.log(counter())
console.log(counter())


