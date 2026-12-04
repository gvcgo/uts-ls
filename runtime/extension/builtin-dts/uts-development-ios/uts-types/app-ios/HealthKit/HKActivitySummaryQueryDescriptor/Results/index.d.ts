export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKActivitySummaryQueryDescriptor{
    /**
     * An asynchronous sequence that emits updates from an activity summary query.
     */
    export class Results{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator(): HealthKit.HKActivitySummaryQueryDescriptor.Results.Iterator;
    }
}