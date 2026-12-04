import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * An abstract superclass defining the API through which Core Data communicates with a store.
 */
export class NSIncrementalStore extends CoreData.NSPersistentStore{
    /**
     * Loads the metadata for the store.
     */
    loadMetadata(): void;
    /**
     * Returns a value as appropriate for the given request, or nil if the request cannot be completed.
     * @paramLabel _
     * @paramLabel with
     */
    execute(param1: CoreData.NSPersistentStoreRequest, _with: CoreData.NSManagedObjectContext): any;
    /**
     * Returns an incremental store node encapsulating the persistent external values of the object with a given object ID.
     * @paramLabel with
     * @paramLabel with
     */
    newValuesForObject(_with: CoreData.NSManagedObjectID, _with: CoreData.NSManagedObjectContext): CoreData.NSIncrementalStoreNode;
    /**
     * Returns the relationship for the given relationship of the object with a given object ID.
     * @paramLabel forRelationship
     * @paramLabel forObjectWith
     * @paramLabel with
     */
    newValue(forRelationship: CoreData.NSRelationshipDescription, forObjectWith: CoreData.NSManagedObjectID, _with: CoreData.NSManagedObjectContext): any;
    /**
     * Returns the identifier for the store at a given URL.
     * @paramLabel at
     */
    static identifierForNewStore(at: Foundation.URL): any;
    /**
     * Returns an array containing the object IDs for a given array of newly-inserted objects.
     * @paramLabel for
     */
    obtainPermanentIDs(_for: CoreData.NSManagedObject[]): CoreData.NSManagedObjectID[];
    /**
     * Indicates that objects identified by a given array of object IDs are in use in a managed object context.
     * @paramLabel with
     */
    managedObjectContextDidRegisterObjects(_with: CoreData.NSManagedObjectID[]): void;
    /**
     * Indicates that objects identified by a given array of object IDs are no longer being used by a managed object context.
     * @paramLabel with
     */
    managedObjectContextDidUnregisterObjects(_with: CoreData.NSManagedObjectID[]): void;
    /**
     * Returns a new object ID that uses given data as the key.
     * @paramLabel for
     * @paramLabel referenceObject
     */
    newObjectID(_for: CoreData.NSEntityDescription, referenceObject: any): CoreData.NSManagedObjectID;
    /**
     * Returns the reference data used to construct a given object ID.
     * @paramLabel for
     */
    referenceObject(_for: CoreData.NSManagedObjectID): any;
    /**
     * @paramLabel persistentStoreCoordinator
     * @paramLabel configurationName
     * @paramLabel at
     * @paramLabel options
     */
    constructor(persistentStoreCoordinator: CoreData.NSPersistentStoreCoordinator, configurationName: Swift.String, at: Foundation.URL, options: );
}