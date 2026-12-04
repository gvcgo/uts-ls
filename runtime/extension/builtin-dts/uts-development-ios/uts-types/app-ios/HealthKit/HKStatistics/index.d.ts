import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * An object that represents the result of calculating the minimum, maximum, average, or sum over a set of samples from the HealthKit store.
 */
export class HKStatistics extends ObjectiveC.NSObject{
    /**
     * The quantity type of the samples used to calculate these statistics.
     */
    quantityType: HealthKit.HKQuantityType
    /**
     * The start of the time period included in these statistics.
     */
    startDate: Foundation.Date
    /**
     * The end of the time period included in these statistics.
     */
    endDate: Foundation.Date
    /**
     * An array containing all the sources contributing to these statistics.
     */
    sources: HealthKit.HKSource[]
    /**
     * Returns the average value from all the samples that match the query and that were created by the specified source.
     * @paramLabel for
     */
    averageQuantity(_for: HealthKit.HKSource): HealthKit.HKQuantity;
    /**
     * Returns the average value from all the samples that match the query and that were created by the specified source.
     */
    averageQuantity(): HealthKit.HKQuantity;
    /**
     * Returns the minimum value from all the samples that match the query and that were created by the specified source.
     * @paramLabel for
     */
    minimumQuantity(_for: HealthKit.HKSource): HealthKit.HKQuantity;
    /**
     * Returns the minimum value from all the samples that match the query and that were created by the specified source.
     */
    minimumQuantity(): HealthKit.HKQuantity;
    /**
     * Returns the maximum value from all the samples that match the query and that were created by the specified source.
     * @paramLabel for
     */
    maximumQuantity(_for: HealthKit.HKSource): HealthKit.HKQuantity;
    /**
     * Returns the maximum value from all the samples that match the query and that were created by the specified source.
     */
    maximumQuantity(): HealthKit.HKQuantity;
    /**
     * Returns the most recent value from all the samples that match the query and were created by the specified source.
     * @paramLabel for
     */
    mostRecentQuantity(_for: HealthKit.HKSource): HealthKit.HKQuantity;
    /**
     * Returns the most recent value from all the samples that match the query and were created by the specified source.
     */
    mostRecentQuantity(): HealthKit.HKQuantity;
    /**
     * Returns the date interval of the most recent sample that matches the query and was created by the specified source.
     * @paramLabel for
     */
    mostRecentQuantityDateInterval(_for: HealthKit.HKSource): Foundation.DateInterval;
    /**
     * Returns the date interval of the most recent sample that matches the query and was created by the specified source.
     */
    mostRecentQuantityDateInterval(): Foundation.DateInterval;
    /**
     * Returns the sum of all the samples that match the query and that were created by the specified source.
     * @paramLabel for
     */
    sumQuantity(_for: HealthKit.HKSource): HealthKit.HKQuantity;
    /**
     * Returns the sum of all the samples that match the query and that were created by the specified source.
     */
    sumQuantity(): HealthKit.HKQuantity;
    /**
     * Returns the total duration covering all the samples created by the specified source that also match the query.
     */
    duration(): HealthKit.HKQuantity;
    /**
     * Returns the total duration covering all the samples created by the specified source that also match the query.
     * @paramLabel for
     */
    duration(_for: HealthKit.HKSource): HealthKit.HKQuantity;
}