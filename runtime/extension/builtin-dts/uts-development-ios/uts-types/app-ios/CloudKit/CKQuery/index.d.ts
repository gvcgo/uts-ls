import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CloudKit from 'CloudKit';

/**
 * A query that describes the criteria to apply when searching for records in a database.
 */
export class CKQuery extends ObjectiveC.NSObject{
    /**
     * Creates a query with the specified record type and predicate.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The predicate to use for matching records.
     */
    predicate: Foundation.NSPredicate
    /**
     * The sort descriptors for organizing the query’s results.
     */
    sortDescriptors: Foundation.NSSortDescriptor[]
    /**
     * Creates a query with the specified record type and predicate.
     * @paramLabel recordType
     * @paramLabel predicate
     */
    constructor(recordType: Swift.String, predicate: Foundation.NSPredicate);
    /**
     * The record type to search.
     */
    recordType: Swift.String
}