// Concat Operator Example
const { concat, from, of } = require('rxjs');
const { delay } = require('rxjs/operators');

// Example: Sequential execution of streams
const stream1$ = from([1, 2, 3]);
const stream2$ = from([4, 5, 6]);
const stream3$ = from([7, 8, 9]);

concat(stream1$, stream2$, stream3$).subscribe(
    value => console.log(`Received value: ${value}`),
    error => console.error(error),
    () => console.log('All streams completed in sequence!')
);

// Example: Sequential async operations
function getDataBatch1() {
    return of('Batch 1 Data').pipe(delay(1000));
}

function getDataBatch2() {
    return of('Batch 2 Data').pipe(delay(1000));
}

function getDataBatch3() {
    return of('Batch 3 Data').pipe(delay(1000));
}

concat(
    getDataBatch1(),
    getDataBatch2(),
    getDataBatch3()
).subscribe(
    data => console.log('Received:', data),
    error => console.error(error),
    () => console.log('All batches processed in sequence!')
);