export * from "./Results"
export * from "./Result"

import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query descriptor that gathers a collection of statistics calculated over a series of fixed-length time intervals.
 */
export class HKStatisticsCollectionQueryDescriptor{
    /**
     * A predicate that defines the set of data that the query uses to calculate the statistics.
     */
    predicate: HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>
    /**
     * A list of options that define the type of statistical calculations performed and the way in which HealthKit merges data from multiple sources.
     */
    options: HealthKit.HKStatisticsOptions
    /**
     * The date that anchors the collection’s time intervals.
     */
    anchorDate: Foundation.Date
    /**
     * The date components that define the time interval for each statistics object in the collection.
     */
    intervalComponents: Foundation.DateComponents
    /**
     * Creates a statistics collection query descriptor.
     * @paramLabel predicate
     * @paramLabel options
     * @paramLabel anchorDate
     * @paramLabel intervalComponents
     */
    constructor(predicate: HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>, options: HealthKit.HKStatisticsOptions, anchorDate: Foundation.Date, intervalComponents: Foundation.DateComponents);
    /**
     * Runs a one-shot query and asynchronously returns statistics calculated from the current matching results.
     * @paramLabel for
     */
    result(_for: HealthKit.HKHealthStore): HealthKit.HKStatisticsCollection;
    /**
     * Initiates a long-running query that returns statistics and updates using an asynchronous sequence.
     * @paramLabel for
     */
    results(_for: HealthKit.HKHealthStore): HealthKit.HKStatisticsCollectionQueryDescriptor.Results;
}