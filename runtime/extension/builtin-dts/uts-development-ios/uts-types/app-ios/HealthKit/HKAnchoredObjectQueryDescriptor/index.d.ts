export * from "./Results"
export * from "./Result"

import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

export class HKAnchoredObjectQueryDescriptor<Sample>{
    /**
     * A predicate that limits the results that the query returns.
     */
    predicates: HealthKit.HKSamplePredicate<Sample>[]
    /**
     * An anchor that a previous anchored object query returned.
     */
    anchor: HealthKit.HKQueryAnchor
    /**
     * The maximum number of samples that the query returns.
     */
    limit: Swift.Int
    /**
     * Creates an anchored object query descriptor.
     * @paramLabel predicates
     * @paramLabel anchor
     * @paramLabel limit
     */
    constructor<Sample>(predicates: HealthKit.HKSamplePredicate<Sample>[], anchor: HealthKit.HKQueryAnchor, limit: Swift.Int);
    /**
     * Runs a one-shot query and asynchronously returns a snapshot of the current matching results.
     * @paramLabel for
     */
    result<Sample>(_for: HealthKit.HKHealthStore): HealthKit.HKAnchoredObjectQueryDescriptor;
    /**
     * Initiates a long-running query that returns its results using an asynchronous sequence.
     * @paramLabel for
     */
    results<Sample>(_for: HealthKit.HKHealthStore): HealthKit.HKAnchoredObjectQueryDescriptor;
}