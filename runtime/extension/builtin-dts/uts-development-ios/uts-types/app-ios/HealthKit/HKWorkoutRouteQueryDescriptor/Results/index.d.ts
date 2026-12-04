export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKWorkoutRouteQueryDescriptor{
    /**
     * An asynchronous sequence that emits data about individual locations from a workout route sample.
     */
    export class Results{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator(): HealthKit.HKWorkoutRouteQueryDescriptor.Results.Iterator;
    }
}