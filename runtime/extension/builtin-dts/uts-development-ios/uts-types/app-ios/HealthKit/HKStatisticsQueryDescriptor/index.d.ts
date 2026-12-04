import * as HealthKit from 'HealthKit';

/**
 * A query descriptor that calculates the minimum, maximum, average, or sum over a set of samples from the HealthKit store.
 */
export class HKStatisticsQueryDescriptor{
    /**
     * A predicate that defines the set of data that the query uses to calculate the statistics.
     */
    predicate: HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>
    /**
     * A list of options that define the type of statistical calculations performed and the way in which HealthKit merges data from multiple sources.
     */
    options: HealthKit.HKStatisticsOptions
    /**
     * Creates a statistics query descriptor.
     * @paramLabel predicate
     * @paramLabel options
     */
    constructor(predicate: HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>, options: HealthKit.HKStatisticsOptions);
    /**
     * Runs a one-shot query and asynchronously returns a snapshot of the current matching results.
     * @paramLabel for
     */
    result(_for: HealthKit.HKHealthStore): HealthKit.HKStatistics;
}