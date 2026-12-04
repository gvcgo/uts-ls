import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A general query that returns a snapshot of all the matching samples currently saved in the HealthKit store.
 */
export class HKSampleQuery extends HealthKit.HKQuery{
    /**
     * The maximum number of samples that this query returns.
     */
    limit: Swift.Int
    /**
     * The sort descriptors that specify the order of the results returned by this query.
     */
    sortDescriptors: Foundation.NSSortDescriptor[]
    /**
     * Creates a query for samples that match any of the query descriptors you provided, sorted by the sort descriptors you provided.
     * @paramLabel sampleType
     * @paramLabel predicate
     * @paramLabel limit
     * @paramLabel sortDescriptors
     * @paramLabel resultsHandler
     */
    constructor(sampleType: HealthKit.HKSampleType, predicate: Foundation.NSPredicate, limit: Swift.Int, sortDescriptors: Foundation.NSSortDescriptor[], resultsHandler: (param0: [HealthKit.HKSampleQuery, HealthKit.HKSample[], Error])=> void);
    /**
     * Creates a query for samples that match any of the query descriptors you provided, sorted by the sort descriptors you provided.
     * @paramLabel queryDescriptors
     * @paramLabel limit
     * @paramLabel resultsHandler
     */
    constructor(queryDescriptors: HealthKit.HKQueryDescriptor[], limit: Swift.Int, resultsHandler: (param0: [HealthKit.HKSampleQuery, HealthKit.HKSample[], Error])=> void);
    /**
     * Creates a query for samples that match any of the query descriptors you provided, sorted by the sort descriptors you provided.
     * @paramLabel queryDescriptors
     * @paramLabel limit
     * @paramLabel sortDescriptors
     * @paramLabel resultsHandler
     */
    constructor(queryDescriptors: HealthKit.HKQueryDescriptor[], limit: Swift.Int, sortDescriptors: Foundation.NSSortDescriptor[], resultsHandler: (param0: [HealthKit.HKSampleQuery, HealthKit.HKSample[], Error])=> void);
}