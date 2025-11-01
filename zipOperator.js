// Zip Operator Example
const { zip, from } = require('rxjs');
const { map } = require('rxjs/operators');
// Example: Combining corresponding elements from multiple streams
const numbers$ = from([1, 2, 3, 4]);
const letters$ = from(['a', 'b', 'c', 'd']);
zip(numbers$, letters$).subscribe(
    ([num, letter]) => console.log(`Combined: ${num}${letter}`),
    error => console.error(error),
    () => console.log('Completed!')
);
// Example: Creating pairs of data
const firstNames$ = from(['John', 'Jane', 'Mike']);
const lastNames$ = from(['Doe', 'Smith', 'Johnson']);
const ages$ = from([25, 30, 35]);
zip(
    firstNames$,
    lastNames$,
    ages$
).pipe(
    map(([firstName, lastName, age]) => ({
        fullName: `${firstName} ${lastName}`,
        age: age
    }))
).subscribe(
    person => console.log('Person:', person),
    error => console.error(error),
    () => console.log('Completed!')
);