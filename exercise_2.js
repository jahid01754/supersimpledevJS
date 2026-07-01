// solution of 2.a

let soup = 10;
let burger = 8;
let iceCream = 5;

let total = soup + burger * 3 + 5;

console.log(total);

// solution of 2.b

let oneOrder = total;
let totalOrder = oneOrder * 3;

let paymentForEachPerson = totalOrder / 3;

console.log(paymentForEachPerson);

// solution of 2.c

let toaster = 18.5;
let shirt = 7.5;

let totalC = toaster + shirt * 2;

console.log(totalC);

// solution of 2.d

let tax = 0.1;

let taxAmountD = totalC * tax;

console.log(taxAmountD);

// solution of 2.e

let taxE = 0.2;

let taxAmountE = totalC * taxE;

console.log(taxAmountE);

// solution of 2.f

let basketball = 20.95;
let tShirt = 7.99;
let toasterf = 18.99;

let shippingCharge = 4.99;

let totalf = (basketball * 100 + tShirt * 100 + toasterf * 100) / 100;

console.log(totalf);

// solution of 2.g

let totalBeforeTax = totalf + shippingCharge;

console.log(totalBeforeTax);

// solution of 2.h

let taxh = 0.1 * 100;

let taxAmountH = Math.round(totalBeforeTax * taxh) / 100;

console.log(taxAmountH);

// solution of 2.i

let orderTotal = totalBeforeTax + taxAmountH;

console.log(orderTotal);

// solution for 2.j

const num = 2.8;
let rounded;

if (num >= 2.8) {
  rounded = Math.floor(num);
}

console.log(rounded);

// solution of 2.k

const numK = 2.2;
let roundedK;

if (numK <= 2.2) {
  roundedK = Math.ceil(numK);
}

console.log(roundedK);

// solution of Bonus

let numBonus = 2.6;

let roundedBonus;

if (numBonus <= 2.5) {
  roundedBonus = Math.floor(numBonus);
} else {
  roundedBonus = Math.ceil(numBonus);
}

console.log(roundedBonus);

// soluiton of 2.l

let celsius = 25;

let fahrenheit = (celsius * 9) / 5 + 32;

console.log(fahrenheit);

// solution of 2.m

let fahrenheitM = 86;

let celsiusM = ((fahrenheitM - 32) * 5) / 9;

console.log(celsiusM);

// solution of 2.n

let celsiusN = -5;

let fahrenheitN = (celsiusN * 9) / 5 + 32;

console.log(fahrenheitN);
