import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query that returns a list of sources, such as apps and devices, that have saved matching queries to the HealthKit store.
 */
export class HKSourceQuery extends HealthKit.HKQuery{
    /**
     * Instantiates and returns a source query.
     * @paramLabel sampleType
     * @paramLabel samplePredicate
     * @paramLabel completionHandler
     */
    constructor(sampleType: HealthKit.HKSampleType, samplePredicate: Foundation.NSPredicate, completionHandler: (param0: [HealthKit.HKSourceQuery, Swift.Set<HealthKit.HKSource>, Error])=> void);
}