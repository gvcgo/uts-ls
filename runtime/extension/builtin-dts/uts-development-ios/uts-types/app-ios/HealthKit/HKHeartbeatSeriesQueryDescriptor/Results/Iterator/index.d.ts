import * as HealthKit from 'HealthKit';

export namespace HKHeartbeatSeriesQueryDescriptor{
    export namespace Results{
        /**
         * An iterator for accessing individual data entries from the series.
         */
        export class Iterator{
            /**
             * Asynchronously waits for the next heartbeat and returns it.
             */
            next(): HealthKit.HKHeartbeatSeriesQueryDescriptor.Heartbeat;
        }
    }
}