let user = { name: 'John' };
let number = +prompt('Enter age:');
user.age = number;
console.log('1. Object user', user);

let admin = Object.assign({}, user, { role: 'admin' });
console.log('2. Object admin', admin);

let { name, age, role } = admin;
console.log(`Variable name = ${name}, age = ${age}, role = ${role}`);