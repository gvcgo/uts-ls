export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKElectrocardiogramQueryDescriptor{
    /**
     * An asynchronous sequence that emits data about individual voltage measurements from an electrocardiogram sample.
     */
    export class Results{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator(): HealthKit.HKElectrocardiogramQueryDescriptor.Results.Iterator;
    }
}