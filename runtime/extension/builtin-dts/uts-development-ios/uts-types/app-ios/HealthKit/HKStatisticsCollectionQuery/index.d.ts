import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

/**
 * A query that performs multiple statistics queries over a series of fixed-length time intervals.
 */
export class HKStatisticsCollectionQuery extends HealthKit.HKQuery{
    /**
     * The anchor date for the collection’s time intervals.
     */
    anchorDate: Foundation.Date
    /**
     * A list of options that define the type of statistical calculations performed and the way in which data from multiple sources are merged.
     */
    options: HealthKit.HKStatisticsOptions
    /**
     * The date components that define the time interval for each statistics object in the collection.
     */
    intervalComponents: Foundation.DateComponents
    /**
     * The results handler for the query’s initial results.
     */
    initialResultsHandler: (param0: [HealthKit.HKStatisticsCollectionQuery, HealthKit.HKStatisticsCollection, Error])=> void
    /**
     * The results handler for monitoring updates to the HealthKit store.
     */
    statisticsUpdateHandler: (param0: [HealthKit.HKStatisticsCollectionQuery, HealthKit.HKStatistics, HealthKit.HKStatisticsCollection, Error])=> void
    /**
     * Initializes a statistics collection query to perform the specified calculations over a set of time intervals.
     * @paramLabel quantityType
     * @paramLabel quantitySamplePredicate
     * @paramLabel options
     * @paramLabel anchorDate
     * @paramLabel intervalComponents
     */
    constructor(quantityType: HealthKit.HKQuantityType, quantitySamplePredicate: Foundation.NSPredicate, options: HealthKit.HKStatisticsOptions, anchorDate: Foundation.Date, intervalComponents: Foundation.DateComponents);
}