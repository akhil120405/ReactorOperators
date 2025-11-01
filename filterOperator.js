// Filter Operator Example
const { from } = require('rxjs');
const { filter } = require('rxjs/operators');

// Example: Filtering even numbers
const numbers$ = from([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

numbers$.pipe(
    filter(num => num % 2 === 0)
).subscribe(
    num => console.log(`Even number found: ${num}`),
    error => console.error(error),
    () => console.log('Completed!')
);

// Example: Filtering words with length greater than 4
const words$ = from(['cat', 'elephant', 'dog', 'rhinoceros', 'rat', 'lion']);

words$.pipe(
    filter(word => word.length > 4)
).subscribe(
    word => console.log(`Long word found: ${word}`),
    error => console.error(error),
    () => console.log('Completed!')
);