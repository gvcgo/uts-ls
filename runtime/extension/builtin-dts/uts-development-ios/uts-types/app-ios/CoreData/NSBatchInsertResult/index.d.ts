import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * The result that Core Data returns when executing a batch-insertion request.
 */
export class NSBatchInsertResult extends CoreData.NSPersistentStoreResult{
    /**
     * The result of a batch-insertion request.
     */
    result: any
    /**
     * The type of result that Core Data returns from this request.
     */
    resultType: CoreData.NSBatchInsertRequestResultType
    constructor();
}