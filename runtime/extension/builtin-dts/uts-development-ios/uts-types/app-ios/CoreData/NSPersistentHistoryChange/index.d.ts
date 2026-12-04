import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A change representing the insertion, update, or deletion of a managed object in the persistent store.
 */
export class NSPersistentHistoryChange extends ObjectiveC.NSObject{
    /**
     * Requests an entity description for the managed object type affected by the change using the provided context.
     * @paramLabel with
     */
    static entityDescription(_with: CoreData.NSManagedObjectContext): CoreData.NSEntityDescription;
    /**
     * The entity description of the persistent history change entity.
     */
    static entityDescription: CoreData.NSEntityDescription
    /**
     * A fetch request that has the persistent history change as the entity.
     */
    static fetchRequest: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>
    /**
     * The change’s numeric identifier.
     */
    changeID: Swift.Int64
    /**
     * The identifier of the managed object that changed.
     */
    changedObjectID: CoreData.NSManagedObjectID
    /**
     * The type of change to the managed object in the persistent store.
     */
    changeType: CoreData.NSPersistentHistoryChangeType
    /**
     * A dictionary of attributes marked for preservation after deletion, and their values when deleted.
     */
    tombstone: 
    /**
     * The persistent history transaction containing this change.
     */
    transaction: CoreData.NSPersistentHistoryTransaction
    /**
     * The set of properties that were updated on the managed object.
     */
    updatedProperties: Swift.Set<CoreData.NSPropertyDescription>
    constructor();
}