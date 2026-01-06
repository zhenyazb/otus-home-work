function sumNumbersOfRange(first, last) {
    let sum = 0;
    for (let i = first; i <= last; i++) {
        sum = sum + i;
    }
    return sum;
}

function showMultTable(num) {
    for (let i = 1; i <= 10; i++) {
        const expression = num * i;
        console.log(`${num} x ${i} = ${expression}`);
    }
}

function averageOfOdd(number) {
    let odd = 0;
    let sum = 0;

    if (number % 2 === 0) {
        odd = number / 2;
    } else {
        odd = (number - 1) / 2 + 1;
    }

    for (let i = 1; i <= number; i = i + 2) {
        sum = sum + i;
    }

    return sum / odd;
}

console.log('Sum from 50 to 100 is', sumNumbersOfRange(50, 100));

console.log('Multiplication talbe for 7', showMultTable(7));

const number = prompt('Enter the number:');
console.log(`Average of odd numbers from 1 to ${number} is`, averageOfOdd(number));