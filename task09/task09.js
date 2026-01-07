function isRightTriangle(a, b, c) {
    const arr = [a, b, c].sort((a, b) => b - a);
    return arr[0] === Math.sqrt(Math.pow(arr[1], 2) + Math.pow(arr[2], 2));
}

function getLength(radius) {
    return 2 * Math.PI * radius;
}

function getSquare(radius) {
    return Math.PI * Math.pow(radius, 2);
}

function getRoots(a, b, c) {
    const d = Math.pow(b, 2) - 4 * a * c;
    if (d > 0) {
        const root1 = (-b - Math.sqrt(d)) / (2 * a);
        const root2 = (-b + Math.sqrt(d)) / (2 * a);
        return [root1, root2];
    } else if (d === 0) {
        return -b / 2 * a;
    } else { return 'No real roots'; }
}

console.log(isRightTriangle(3, 5, 4));

console.log('Length with R=5 is', getLength(5));
console.log('Square with R=5 is', getSquare(5));

console.log(getRoots(1, -6, 9));

