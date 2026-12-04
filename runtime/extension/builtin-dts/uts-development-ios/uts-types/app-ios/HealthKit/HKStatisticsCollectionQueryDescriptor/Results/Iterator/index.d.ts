import * as HealthKit from 'HealthKit';

export namespace HKStatisticsCollectionQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for statistics collection query results.
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next element and returns it.
             */
            next(): HealthKit.HKStatisticsCollectionQueryDescriptor.Result;
        }
    }
}