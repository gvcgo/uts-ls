export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKQuantitySeriesSampleQueryDescriptor{
    /**
     * An asynchronous sequence that emits data from the quantity series query.
     */
    export class Results{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator(): HealthKit.HKQuantitySeriesSampleQueryDescriptor.Results.Iterator;
    }
}