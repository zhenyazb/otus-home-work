function maxNumber(a, b) {
    if (a !== b) {
        return a > b ? a : b;
    }
    else {
        console.log('Numbers are equal');
        return a;
    }
}

function monthName(monthNumber) {
    switch (monthNumber) {
        case `1`:
            return 'January';
        case `2`:
            return 'February';
        case `3`:
            return 'March';
        case `4`:
            return 'April';
        case `5`:
            return 'May';
        case `6`:
            return 'June';
        case `7`:
            return 'July';
        case `8`:
            return 'August';
        case `9`:
            return 'September';
        case `10`:
            return 'October';
        case `11`:
            return 'November';
        case `12`:
            return 'December';
        default:
            return 'There is no month with this number';
    }
}

function isCircleFitSquare(circleS, squareS) {

    const circleDiameter = 2 * Math.sqrt(circleS / Math.PI).toFixed(4);
    const squareSide = Math.sqrt(squareS).toFixed(4);

    return circleDiameter <= squareSide;
}

console.log('Max of 3 and 5 is', maxNumber(3, 5));

const number = prompt('Enter number from 1 to 12', 5);
console.log('Month is', monthName(number));

console.log('Circle with S = 70 fit square with S = 100', isCircleFitSquare(70, 100));