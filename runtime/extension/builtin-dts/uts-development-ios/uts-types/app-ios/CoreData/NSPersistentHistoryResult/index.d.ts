import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * The result of a request to fetch persistent history.
 */
export class NSPersistentHistoryResult extends CoreData.NSPersistentStoreResult{
    /**
     * The result of the history request determined by the persistent history result type.
     */
    result: any
    /**
     * The type of result that the persistent history change request returns.
     */
    resultType: CoreData.NSPersistentHistoryResultType
    constructor();
}