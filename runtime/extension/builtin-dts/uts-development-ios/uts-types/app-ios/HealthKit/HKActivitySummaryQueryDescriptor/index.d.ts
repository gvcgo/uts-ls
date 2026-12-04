export * from "./Results"

import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';

/**
 * A query interface that reads activity summaries using Swift concurrency.
 */
export class HKActivitySummaryQueryDescriptor{
    /**
     * A predicate that limits the results that the query returned.
     */
    predicate: Foundation.NSPredicate
    /**
     * Instantiates an activity summary query descriptor.
     * @paramLabel predicate
     */
    constructor(predicate: Foundation.NSPredicate);
    /**
     * Runs a one-shot query and asynchronously returns a snapshot of the current matching results.
     * @paramLabel for
     */
    result(_for: HealthKit.HKHealthStore): HealthKit.HKActivitySummary[];
    /**
     * Initiates a long-running query that returns its results using an asynchronous sequence.
     * @paramLabel for
     */
    results(_for: HealthKit.HKHealthStore): HealthKit.HKActivitySummaryQueryDescriptor.Results;
}