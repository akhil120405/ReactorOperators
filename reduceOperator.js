// Reduce Operator Example
const { from } = require('rxjs');
const { reduce } = require('rxjs/operators');
// Example: Sum of numbers
const numbers$ = from([1, 2, 3, 4, 5]);
numbers$.pipe(
    reduce((acc, curr) => acc + curr, 0)
).subscribe(
    sum => console.log(`Sum of numbers: ${sum}`),
    error => console.error(error),
    () => console.log('Completed!')
);
// Example: Concatenating strings
const words$ = from(['Hello', ' ', 'Reactive', ' ', 'World']);
words$.pipe(
    reduce((acc, curr) => acc + curr, '')
).subscribe(
    sentence => console.log(`Concatenated sentence: ${sentence}`),
    error => console.error(error),
    () => console.log('Completed!')
);
// Example: Finding maximum number
const moreNumbers$ = from([23, 45, 12, 67, 34]);
moreNumbers$.pipe(
    reduce((max, curr) => curr > max ? curr : max, Number.MIN_SAFE_INTEGER)
).subscribe(
    max => console.log(`Maximum number: ${max}`),
    error => console.error(error),
    () => console.log('Completed!')
);