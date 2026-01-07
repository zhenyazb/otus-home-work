/* eslint-disable no-unused-vars */
function diff(a, b) {
    return a > b ? a - b : b - a;
}

function isWord(str) {
    const newStr = str.split('').find((el) => el === ' ');
    return newStr !== ' ';
}

function pow(a, x) {
    let res = a;
    for (let i = 1; i < Math.abs(x); i++) {
        res = res * a;
    }
    return x >= 0 ? res : 1 / res;
}

