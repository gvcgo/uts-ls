export * from "./Results"
export * from "./Result"
export * from "./Options"

import * as HealthKit from 'HealthKit';

/**
 * A query interface that reads the series data associated with quantity samples using Swift concurrency.
 */
export class HKQuantitySeriesSampleQueryDescriptor{
    /**
     * A predicate that defines the set of series samples that the query returns.
     */
    predicate: HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>
    /**
     * A set of options for the query. For a list of possible values, see 
.
     */
    options: HealthKit.HKQuantitySeriesSampleQueryDescriptor.Options
    /**
     * Creates a quantity series query descriptor.
     * @paramLabel predicate
     * @paramLabel options
     */
    constructor(predicate: HealthKit.HKSamplePredicate<HealthKit.HKQuantitySample>, options: HealthKit.HKQuantitySeriesSampleQueryDescriptor.Options);
    /**
     * Runs a one-shot query that returns an asynchronous sequence of matching series samples.
     * @paramLabel for
     */
    results(_for: HealthKit.HKHealthStore): HealthKit.HKQuantitySeriesSampleQueryDescriptor.Results;
}