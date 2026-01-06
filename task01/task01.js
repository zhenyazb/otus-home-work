function sum(a, b) {
    return a + b;
}

function mult(a, b) {
    return a * b;
}

function charAmount(a, b) {
    return a.length + b.length;
}

function sumNumbers(digits) {
    if (digits.length === 3) {
        return Number(digits[0]) + Number(digits[1]) + Number(digits[2]);
    }
    else { console.log('Length of the number is not 3'); }
}

console.log('Sum of 3 and 4 is', sum(3, 4));
console.log('Multiplication of 3 and 4 is', mult(3, 4));

console.log('Amount of \'abc\' and \'de\' is', charAmount('abc', 'de'));

const str = prompt("Enter the number of 3 digits", 123);
console.log(`Sum of digits in ${str} is`, sumNumbers(str));