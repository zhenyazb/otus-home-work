function sumArray(array) {
    let sum = 0;
    array.forEach((el) => sum = sum + el);
    return sum;
}

function doubleElements(originalArray) {
    const newArray = originalArray.map((el) => el * 2);
    return newArray;
}

function findMin(array) {
    array.sort((a, b) => a - b);
    return array[0];
}

function findMax(array) {
    array.sort((a, b) => b - a);
    return array[0];
}

const arr = [6, 4, 13, 8, 11, 9, 2, 17, 7, 10];
console.log(arr);
console.log('Sum of array is', sumArray(arr));
console.log('Array with doubled elements is', doubleElements(arr));
console.log('Min element is', findMin(arr));
console.log('Max element is', findMax(arr));
