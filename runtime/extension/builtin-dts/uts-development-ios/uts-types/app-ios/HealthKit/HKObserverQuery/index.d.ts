import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A long-running query that monitors the HealthKit store and updates your app when the HealthKit store saves or deletes a matching sample.
 */
export class HKObserverQuery extends HealthKit.HKQuery{
    /**
     * Creates a query that monitors the HealthKit store and responds to any changes matching any of the query descriptors you provided.
     * @paramLabel sampleType
     * @paramLabel predicate
     * @paramLabel updateHandler
     */
    constructor(sampleType: HealthKit.HKSampleType, predicate: Foundation.NSPredicate, updateHandler: (param0: [HealthKit.HKObserverQuery, (param0: void)=> void, Error])=> void);
    /**
     * Creates a query that monitors the HealthKit store and responds to any changes matching any of the query descriptors you provided.
     * @paramLabel queryDescriptors
     * @paramLabel updateHandler
     */
    constructor(queryDescriptors: HealthKit.HKQueryDescriptor[], updateHandler: (param0: [HealthKit.HKObserverQuery, Swift.Set<HealthKit.HKSampleType>, (param0: void)=> void, Error])=> void);
}