import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';
import * as Swift from 'Swift';

/**
 * A query that accesses the series data associated with a quantity sample.
 */
export class HKQuantitySeriesSampleQuery extends HealthKit.HKQuery{
    /**
     * A Boolean value that determines whether the query should return the series sample.
     */
    includeSample: Swift.Bool
    /**
     * A Boolean value that determines whether the query groups the results based on the quantity sample’s start date.
     */
    orderByQuantitySampleStartDate: Swift.Bool
    /**
     * Creates a new series query.
     * @paramLabel quantityType
     * @paramLabel predicate
     * @paramLabel quantityHandler
     */
    constructor(quantityType: HealthKit.HKQuantityType, predicate: Foundation.NSPredicate, quantityHandler: (param0: [HealthKit.HKQuantitySeriesSampleQuery, HealthKit.HKQuantity, Foundation.DateInterval, HealthKit.HKQuantitySample, Swift.Bool, Error])=> void);
    /**
     * Creates a new series query.
     * @paramLabel sample
     * @paramLabel quantityHandler
     */
    constructor(sample: HealthKit.HKQuantitySample, quantityHandler: (param0: [HealthKit.HKQuantitySeriesSampleQuery, HealthKit.HKQuantity, Foundation.Date, Swift.Bool, Error])=> void);
}