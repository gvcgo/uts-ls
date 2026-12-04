import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * An object that describes the result of a batch delete request.
 */
export class NSBatchDeleteResult extends CoreData.NSPersistentStoreResult{
    /**
     * The value the request returns after it executes.
     */
    result: any
    /**
     * The data type of the request’s result value.
     */
    resultType: CoreData.NSBatchDeleteRequestResultType
    constructor();
}