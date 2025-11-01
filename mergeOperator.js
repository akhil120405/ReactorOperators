// Merge Operator Example
const { merge, interval } = require('rxjs');
const { map, take } = require('rxjs/operators');
// Example: Merging multiple streams
const stream1$ = interval(1000).pipe(
    map(val => `Stream 1: ${val}`),
    take(3)
);
const stream2$ = interval(1500).pipe(
    map(val => `Stream 2: ${val}`),
    take(3)
);
merge(stream1$, stream2$).subscribe(
    value => console.log(value),
    error => console.error(error),
    () => console.log('Completed!')
);
// Example: Merging async data streams
function getDataStream1() {
    return interval(1000).pipe(
        map(val => ({ source: 'API 1', value: val })),
        take(3)
    );
}
function getDataStream2() {
    return interval(1500).pipe(
        map(val => ({ source: 'API 2', value: val })),
        take(3)
    );
}
merge(getDataStream1(), getDataStream2()).subscribe(
    data => console.log('Received data:', data),
    error => console.error(error),
    () => console.log('All streams completed!')
);