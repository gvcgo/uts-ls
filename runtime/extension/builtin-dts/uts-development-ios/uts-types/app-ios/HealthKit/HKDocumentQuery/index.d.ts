import * as ObjectiveC from 'ObjectiveC';
import * as HealthKit from 'HealthKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A query that returns a snapshot of all matching documents currently saved in the HealthKit store.
 */
export class HKDocumentQuery extends HealthKit.HKQuery{
    /**
     * The maximum number of documents the receiver will return upon completion.
     */
    limit: Swift.Int
    /**
     * An array of sort descriptors that specify the order of the results returned by this query.
     */
    sortDescriptors: Foundation.NSSortDescriptor[]
    /**
     * A Boolean value that indicates whether the sample includes the full document’s data.
     */
    includeDocumentData: Swift.Bool
    /**
     * Instantiates and returns a document query.
     * @paramLabel documentType
     * @paramLabel predicate
     * @paramLabel limit
     * @paramLabel sortDescriptors
     * @paramLabel includeDocumentData
     * @paramLabel resultsHandler
     */
    constructor(documentType: HealthKit.HKDocumentType, predicate: Foundation.NSPredicate, limit: Swift.Int, sortDescriptors: Foundation.NSSortDescriptor[], includeDocumentData: Swift.Bool, resultsHandler: (param0: [HealthKit.HKDocumentQuery, HealthKit.HKDocumentSample[], Swift.Bool, Error])=> void);
}