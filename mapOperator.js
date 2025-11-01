// Map Operator Example
const { from } = require('rxjs');
const { map } = require('rxjs/operators');

// Example: Converting numbers to their squares
const numbers$ = from([1, 2, 3, 4, 5]);

numbers$.pipe(
    map(num => num * num)
).subscribe(
    result => console.log(`Original: ${Math.sqrt(result)}, Mapped: ${result}`),
    error => console.error(error),
    () => console.log('Completed!')
);

// Example: Converting strings to uppercase
const words$ = from(['hello', 'world', 'reactive', 'programming']);

words$.pipe(
    map(word => word.toUpperCase())
).subscribe(
    result => console.log(`Original: ${result.toLowerCase()}, Mapped: ${result}`),
    error => console.error(error),
    () => console.log('Completed!')
);