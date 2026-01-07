function getDayOfWeek(stringDate) {

    const reverseDate = stringDate.split('.').reverse().join('-');
    const date = new Date(reverseDate);
    const day = date.getDay();

    switch (day) {
        case 0:
            return 'Воскресенье';
        case 1:
            return 'Понедельник';
        case 2:
            return 'Вторник';
        case 3:
            return 'Среда';
        case 4:
            return 'Четверг';
        case 5:
            return 'Пятница';
        case 6:
            return 'Суббота';
    }
}

function getPassedSeconds() {
    const date = new Date;
    const seconds = (date.getHours() * 60 + date.getMinutes()) * 60 + date.getSeconds();
    return seconds;
}

function getYangest(birthOne, birthTwo) {
    const reverseDateOne = birthOne.split('.').reverse().join('-');
    const reverseDateTwo = birthTwo.split('.').reverse().join('-');
    const dateOne = new Date(reverseDateOne);
    const dateTwo = new Date(reverseDateTwo);
    const timeStampOne = dateOne.getTime();
    const timeStampTwo = dateTwo.getTime();
    if (timeStampOne > timeStampTwo) {
        return 'Первый моложе';
    } else if (timeStampOne < timeStampTwo) {
        return 'Второй моложе';
    }
    else { return 'Они одного возраста'; }

}

const dateString = prompt('Введите дату в формате ДД.ММ.ГГГГ');
console.log(getDayOfWeek(dateString));

console.log('С начала дня прошло ', getPassedSeconds(), 'секунд');

console.log(getYangest('17.11.1989', '20.07.2000'));