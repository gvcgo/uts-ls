import * as HealthKit from 'HealthKit';

export namespace HKQuantitySeriesSampleQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for accessing individual data entries from the series. 
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next element and returns it.
             */
            next(): HealthKit.HKQuantitySeriesSampleQueryDescriptor.Result;
        }
    }
}