import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * Options for specifying the statistic to calculate.
 */
export class HKStatisticsOptions{
    /**
     * Returns a newly initialized statistics option using the provided integer.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * An option indicating that the system calculates the specified statistics separately for each source.
     */
    static separateBySource: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system calculates the average quantity for the samples.
     */
    static discreteAverage: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system calculates the minimum quantity for the samples.
     */
    static discreteMin: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system calculates the maximum quantity for the samples.
     */
    static discreteMax: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system calculates the sum of all the quantities for the samples.
     */
    static cumulativeSum: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system returns the most recent quantity from the matching samples.
     */
    static mostRecent: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system returns the most recent quantity from the matching samples.
     */
    static discreteMostRecent: HealthKit.HKStatisticsOptions
    /**
     * An option indicating that the system calculates the total duration covering all the samples.
     */
    static duration: HealthKit.HKStatisticsOptions
}