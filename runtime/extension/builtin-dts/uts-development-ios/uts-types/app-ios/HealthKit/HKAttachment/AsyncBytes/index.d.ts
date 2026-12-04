import * as HealthKit from 'HealthKit';

export namespace HKAttachment{
    export class AsyncBytes{
        makeAsyncIterator(): HealthKit.BufferedAsyncByteIterator;
    }
}