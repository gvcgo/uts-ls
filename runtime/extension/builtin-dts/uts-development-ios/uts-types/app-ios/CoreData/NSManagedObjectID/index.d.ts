import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A compact, universal identifier for a managed object.
 */
export class NSManagedObjectID extends ObjectiveC.NSObject{
    /**
     * The entity description associated with the object ID.
     */
    entity: CoreData.NSEntityDescription
    /**
     * The persistent store that fetched the object for the object ID.
     */
    persistentStore: CoreData.NSPersistentStore
    /**
     * A Boolean value that indicates whether the object ID is temporary.
     */
    isTemporaryID: Swift.Bool
    /**
     * Returns a URI that provides an archiveable reference to the object for the object ID.
     */
    uriRepresentation(): Foundation.URL;
    constructor();
}