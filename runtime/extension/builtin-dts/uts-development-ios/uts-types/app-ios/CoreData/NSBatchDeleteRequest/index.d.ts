import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * A request that deletes objects in the SQLite persistent store without loading them into memory.
 */
export class NSBatchDeleteRequest extends CoreData.NSPersistentStoreRequest{
    /**
     * Creates a request that deletes the managed objects with the specified identifiers.
     * @paramLabel fetchRequest
     */
    constructor(fetchRequest: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>);
    /**
     * Creates a request that deletes the managed objects with the specified identifiers.
     * @paramLabel objectIDs
     */
    constructor(objectIDs: CoreData.NSManagedObjectID[]);
    /**
     * The type of result the request provides when it executes.
     */
    resultType: CoreData.NSBatchDeleteRequestResultType
    /**
     * The fetch request that identifies the managed objects to delete.
     */
    fetchRequest: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>
}