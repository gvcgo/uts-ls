import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * The result returned when executing a batch update request.
 */
export class NSBatchUpdateResult extends CoreData.NSPersistentStoreResult{
    /**
     * The result of a batch-update request, either the number of updated objects, the identifiers of the updated objects, or a status value.
     */
    result: any
    /**
     * The type of result that Core Data returns from the request.
     */
    resultType: CoreData.NSBatchUpdateRequestResultType
    constructor();
}