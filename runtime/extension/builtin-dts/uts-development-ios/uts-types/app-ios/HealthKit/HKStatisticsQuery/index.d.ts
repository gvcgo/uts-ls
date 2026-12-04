import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query that performs statistical calculations over a set of matching quantity samples, and returns the results. 
 */
export class HKStatisticsQuery extends HealthKit.HKQuery{
    /**
     * Initializes a statistics query instance that performs the specified calculations over the matching samples in the HeathKit store.
     * @paramLabel quantityType
     * @paramLabel quantitySamplePredicate
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(quantityType: HealthKit.HKQuantityType, quantitySamplePredicate: Foundation.NSPredicate, options: HealthKit.HKStatisticsOptions, completionHandler: (param0: [HealthKit.HKStatisticsQuery, HealthKit.HKStatistics, Error])=> void);
}