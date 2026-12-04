import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query that returns changes to the HealthKit store, including a snapshot of new changes and continuous monitoring as a long-running query.
 */
export class HKAnchoredObjectQuery extends HealthKit.HKQuery{
    /**
     * Handler for monitoring updates to the HealthKit store.
     */
    updateHandler: (param0: [HealthKit.HKAnchoredObjectQuery, HealthKit.HKSample[], HealthKit.HKDeletedObject[], HealthKit.HKQueryAnchor, Error])=> void
    /**
     * Initializes a new anchored object query.
     * @paramLabel type
     * @paramLabel predicate
     * @paramLabel anchor
     * @paramLabel limit
     * @paramLabel resultsHandler
     */
    constructor(type: HealthKit.HKSampleType, predicate: Foundation.NSPredicate, anchor: HealthKit.HKQueryAnchor, limit: Swift.Int, resultsHandler: (param0: [HealthKit.HKAnchoredObjectQuery, HealthKit.HKSample[], HealthKit.HKDeletedObject[], HealthKit.HKQueryAnchor, Error])=> void);
    /**
     * Initializes a new anchored object query.
     * @paramLabel type
     * @paramLabel predicate
     * @paramLabel anchor
     * @paramLabel limit
     * @paramLabel completionHandler
     */
    constructor(type: HealthKit.HKSampleType, predicate: Foundation.NSPredicate, anchor: Swift.Int, limit: Swift.Int, completionHandler: (param0: [HealthKit.HKAnchoredObjectQuery, HealthKit.HKSample[], Swift.Int, Error])=> void);
    /**
     * Initializes a new anchored object query.
     * @paramLabel queryDescriptors
     * @paramLabel anchor
     * @paramLabel limit
     * @paramLabel resultsHandler
     */
    constructor(queryDescriptors: HealthKit.HKQueryDescriptor[], anchor: HealthKit.HKQueryAnchor, limit: Swift.Int, resultsHandler: (param0: [HealthKit.HKAnchoredObjectQuery, HealthKit.HKSample[], HealthKit.HKDeletedObject[], HealthKit.HKQueryAnchor, Error])=> void);
}