export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKAnchoredObjectQueryDescriptor{
    /**
     * An asynchronous sequence that emits updates from an anchored object query.
     */
    export class Results<Sample>{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator<Sample>(): HealthKit.HKAnchoredObjectQueryDescriptor;
    }
}