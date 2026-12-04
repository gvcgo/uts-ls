import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query that performs complex searches based on the correlation’s contents, and returns a snapshot of all matching samples.
 */
export class HKCorrelationQuery extends HealthKit.HKQuery{
    /**
     * The type of correlation to search for.
     */
    correlationType: HealthKit.HKCorrelationType
    /**
     * A dictionary whose keys are 
 instances and whose values are 
 instances.
     */
    samplePredicates: 
    /**
     * Instantiates and returns a correlation query.
     * @paramLabel type
     * @paramLabel predicate
     * @paramLabel samplePredicates
     * @paramLabel completion
     */
    constructor(type: HealthKit.HKCorrelationType, predicate: Foundation.NSPredicate, samplePredicates: , completion: (param0: [HealthKit.HKCorrelationQuery, HealthKit.HKCorrelation[], Error])=> void);
}