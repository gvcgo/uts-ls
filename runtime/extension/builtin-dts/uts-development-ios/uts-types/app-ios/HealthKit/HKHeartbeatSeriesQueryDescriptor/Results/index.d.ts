export * from "./Iterator"

import * as HealthKit from 'HealthKit';

export namespace HKHeartbeatSeriesQueryDescriptor{
    /**
     * An asynchronous sequence that emits data about individual heartbeats from a heartbeat series sample.
     */
    export class Results{
        /**
         * Creates the asynchronous iterator that produces results from this asynchronous sequence.
         */
        makeAsyncIterator(): HealthKit.HKHeartbeatSeriesQueryDescriptor.Results.Iterator;
    }
}