// FlatMap Operator Example
const { from } = require('rxjs');
const { flatMap } = require('rxjs/operators');
// Example: Flattening nested arrays
const nestedArrays$ = from([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
nestedArrays$.pipe(
    flatMap(arr => arr)
).subscribe(
    num => console.log(`Flattened number: ${num}`),
    error => console.error(error),
    () => console.log('Completed!')
);
// Example: Simulating async operations
const users$ = from(['user1', 'user2', 'user3']);
function getUserDetails(userId) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ id: userId, lastLogin: new Date().toISOString() });
        }, 1000);
    });
}
users$.pipe(
    flatMap(user => getUserDetails(user))
).subscribe(
    userDetails => console.log('User Details:', userDetails),
    error => console.error(error),
    () => console.log('Completed!')
);