import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A set of changes in the persistent history based on a context save or batch operation.
 */
export class NSPersistentHistoryTransaction extends ObjectiveC.NSObject{
    /**
     * Requests an entity description using the provided context for the managed object type affected by the transaction.
     * @paramLabel with
     */
    static entityDescription(_with: CoreData.NSManagedObjectContext): CoreData.NSEntityDescription;
    /**
     * The entity description of the persistent history transaction entity.
     */
    static entityDescription: CoreData.NSEntityDescription
    /**
     * A fetch request that has the persistent history transaction as the entity.
     */
    static fetchRequest: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>
    /**
     * The date of the persistent history change.
     */
    timestamp: Foundation.Date
    /**
     * The array of persistent history changes.
     */
    changes: CoreData.NSPersistentHistoryChange[]
    /**
     * The transaction’s numeric identifier.
     */
    transactionNumber: Swift.Int64
    /**
     * The originating store’s identifier.
     */
    storeID: Swift.String
    /**
     * The originating bundle’s identifier.
     */
    bundleID: Swift.String
    /**
     * The originating process’s identifier.
     */
    processID: Swift.String
    /**
     * The originating context’s name.
     */
    contextName: Swift.String
    /**
     * A granular description of the context that made the persistent history change, if available.
     */
    author: Swift.String
    /**
     * The token that represents this transaction in the persistent history.
     */
    token: CoreData.NSPersistentHistoryToken
    /**
     * Obtains a notification for use in merging the transaction’s changes into a managed object context.
     */
    objectIDNotification(): Foundation.Notification;
    constructor();
}