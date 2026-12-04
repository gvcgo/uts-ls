import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HealthKit from 'HealthKit';

/**
 * A query for reading activity summary objects from the HealthKit store.
 */
export class HKActivitySummaryQuery extends HealthKit.HKQuery{
    /**
     * The handler for monitoring updates to activity summaries saved in the HealthKit store.
     */
    updateHandler: (param0: [HealthKit.HKActivitySummaryQuery, HealthKit.HKActivitySummary[], Error])=> void
    /**
     * Initializes a new active summary query.
     * @paramLabel predicate
     * @paramLabel resultsHandler
     */
    constructor(predicate: Foundation.NSPredicate, resultsHandler: (param0: [HealthKit.HKActivitySummaryQuery, HealthKit.HKActivitySummary[], Error])=> void);
}