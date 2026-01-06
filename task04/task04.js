const user = { name: 'John' };
const number = +prompt('Enter age:');
user.age = number;
console.log('1. Object user', user);

const admin = Object.assign({}, user, { role: 'admin' });
console.log('2. Object admin', admin);

const { name, age, role } = admin;
console.log(`Variable name = ${name}, age = ${age}, role = ${role}`);