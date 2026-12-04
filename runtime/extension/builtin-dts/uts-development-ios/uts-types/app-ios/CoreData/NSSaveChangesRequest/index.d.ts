import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * An encapsulation of a collection of changes to be made by an object store in response to a save operation on a managed object context. 
 */
export class NSSaveChangesRequest extends CoreData.NSPersistentStoreRequest{
    /**
     * Initializes a save changes request with collections of given changes.
     * @paramLabel inserted
     * @paramLabel updated
     * @paramLabel deleted
     * @paramLabel locked
     */
    constructor(inserted: Swift.Set<CoreData.NSManagedObject>, updated: Swift.Set<CoreData.NSManagedObject>, deleted: Swift.Set<CoreData.NSManagedObject>, locked: Swift.Set<CoreData.NSManagedObject>);
    /**
     * The objects that were inserted into the calling context.
     */
    insertedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * The objects that were modified in the calling context.
     */
    updatedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * The objects that were deleted in the calling context.
     */
    deletedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * The objects that were flagged for optimistic locking on the calling context.
     */
    lockedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * Initializes a save changes request with collections of given changes.
     */
    constructor();
}