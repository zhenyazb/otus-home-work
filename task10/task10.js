/* eslint-disable no-useless-escape */
function isDate(date) {
    const reg = /^([0-2]{0,1}[0-9]|3[0-1])[\.\/](0{0,1}[0-9]|1[0-2])[\.\/]([0-9]{2}|[0-9]{4})$/;
    return reg.test(date);
}

function isEmail(email) {
    const reg = /^[0-9A-z_\-\.]+@[0-9a-z]+\.[a-z]{2,3}$/;
    return reg.test(email);
}

function isPhoneNumber(number) {
    const reg = /^\+7\(9[0-9]{2}\)[0-9]{3}\-[0-9]{2}\-[0-9]{2}$/;
    return reg.test(number);
    
}
/* eslint-enable no-useless-escape */

const testDate = prompt('Enter date');
console.log(isDate(testDate));

const testEmail = prompt('Enter email');
console.log(isEmail(testEmail));

const testPhoneNumber = prompt('Enter number');
console.log(isPhoneNumber(testPhoneNumber));