let str1 = "silent";
let str2 = "listen";

let convertFirstStrToArr = str1.split("");
console.log(`convert first string to ${convertFirstStrToArr}`);

let converSecondStrToArr = str2.split("");
console.log(`convert second string to ${converSecondStrToArr}`);

let sorted_str1 = converSecondStrToArr.sort();
console.log(sorted_str1);

let sorted_str2 = converSecondStrToArr.sort();
console.log(sorted_str2);

let joinArr1 = sorted_str1.join();
let joinArr2 = sorted_str2.join();

if (joinArr1 == joinArr2) {
  console.log("Result is ", true);
} else {
  console.log("Result is ", false);
}
