import * as HealthKit from 'HealthKit';

export namespace HKActivitySummaryQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for accessing active summary results.
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next element and returns it.
             */
            next(): HealthKit.HKActivitySummary[];
        }
    }
}