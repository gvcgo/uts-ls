export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKStatisticsCollectionQueryDescriptor{
    /**
     * An asynchronous sequence that emits updates from a statistics collection query.
     */
    export class Results{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator(): HealthKit.HKStatisticsCollectionQueryDescriptor.Results.Iterator;
    }
}