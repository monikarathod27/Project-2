// let a = 13;
// let b = 13;
// if(a >= 0 && b >= 0){
//     if(a > b){
//         console.log("a is larger");
//     }else if(b > a){
//         console.log("b is larger");
//     }else if(a = b){
//         console.log("both are equal");
//     }
// }else{
//     console.log("negative nos are not allowed");
// }

// let age = 22;
// let country = "India";

// if(age >= 18){
//     if(country == "India"){
//         console.log("Eligible to vote in India");
//     }else if(country == "USA"){
//         console.log("Eligible to vote in USA");
//     }
// }else{
//     console.log("Not eligible to vote");
// }

// let num = 30;
// if(num % 2 == 0 || num % 3 == 0){
//     if(num % 5 !== 0){
//         console.log("num is multiple of 2 or 3 but not 5");
//     }else {
//         console.log("num is not multiple of 2 or 3");
//     }
// else{
   // console.log("num is multiple of 5");
   //}
   //}

// let marks = 95;
// if(marks >= 90 && marks <= 100){
//     console.log("Grade A");
// }else if(marks >= 80 && marks < 90){
//     console.log("Grade B");
// } else if(marks >= 70 && marks < 80){
//     console.log("Grade C");
// } else if(marks >= 60 && marks < 70){
//     console.log("Grade D");
// } else if(marks < 60 && marks >= 0){
//     console.log("Grade F");
// } else {
//      console.log("Invalid marks entered");
// }

// let side1 = 25;
// let side2 = 45;
// let side3 = 45;
// if(side1 == side2 && side2 == side3){
//     console.log("Equilateral");
// } else if (side1 == side2 || side2 == side3 || side1 == side3){
//     console.log("Isosceles triangle");
// } else if (side1 !== side2 && side2 !== side3 && side1 !== side3){
//     console.log("Scalene traingle");
// } else {
//     console.log("Invalid input");
// }

let temp = "37%";
if(temp > 40){
    console.log("Very hot");
} else if(temp > 30 && temp <= 40){
    console.log("Hot");
} else if(temp > 20 && temp <= 30){
    console.log("warm");
} else if(temp > 10 && temp <= 20){
    console.log("cool");
} else if(temp <= 10){
    console.log("cold");
}  else {
    console.log("invalid temp");
}        