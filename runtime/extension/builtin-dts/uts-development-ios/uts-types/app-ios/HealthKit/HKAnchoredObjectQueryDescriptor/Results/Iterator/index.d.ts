import * as HealthKit from 'HealthKit';

export namespace HKAnchoredObjectQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for accessing anchored object results.
         */
        export class Iterator<Sample>{
            /**
             * Asynchronously waits for the next element and returns it.
             */
            next<Sample>(): HealthKit.HKAnchoredObjectQueryDescriptor;
        }
    }
}