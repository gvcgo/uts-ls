import * as HealthKit from 'HealthKit';

export namespace HKStatisticsCollectionQueryDescriptor{
    /**
     * A collection of results.
     */
    export class Result{
        /**
         * A collection of statistics, representing the results calculated over separate time intervals.
         */
        statisticsCollection: HealthKit.HKStatisticsCollection
        /**
         * A collection of statistics that have changed.
         */
        updatedStatistics: HealthKit.HKStatistics[]
    }
}