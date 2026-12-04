import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A coordinator that uses the model to help contexts and persistent stores communicate.
 */
export class NSPersistentStoreCoordinator extends ObjectiveC.NSObject{
    /**
     * Creates a persistent store coordinator with the specified managed object model.
     * @paramLabel managedObjectModel
     */
    constructor(managedObjectModel: CoreData.NSManagedObjectModel);
    /**
     * The coordinator’s managed object model.
     */
    managedObjectModel: CoreData.NSManagedObjectModel
    /**
     * The persistent stores associated with the coordinator.
     */
    persistentStores: CoreData.NSPersistentStore[]
    /**
     * The coordinator’s name.
     */
    name: Swift.String
    /**
     * Returns the persistent store for the specified URL. 
     * @paramLabel for
     */
    persistentStore(_for: Foundation.URL): CoreData.NSPersistentStore;
    /**
     * Returns the URL for a specified persistent store.
     * @paramLabel for
     */
    url(_for: CoreData.NSPersistentStore): Foundation.URL;
    /**
     * Sets the URL for a specified persistent store.
     * @paramLabel _
     * @paramLabel for
     */
    setURL(param1: Foundation.URL, _for: CoreData.NSPersistentStore): Swift.Bool;
    /**
     * Creates a persistent store using the provided description and adds it to the coordinator.
     * @paramLabel ofType
     * @paramLabel configurationName
     * @paramLabel at
     * @paramLabel options
     */
    addPersistentStore(ofType: Swift.String, configurationName: Swift.String, at: Foundation.URL, options: ): CoreData.NSPersistentStore;
    /**
     * Creates a persistent store using the provided description and adds it to the coordinator.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    addPersistentStore(_with: CoreData.NSPersistentStoreDescription, completionHandler: (param0: [CoreData.NSPersistentStoreDescription, Error])=> void): void;
    /**
     * Removes the specified persistent store from the coordinator.
     * @paramLabel _
     */
    remove(param1: CoreData.NSPersistentStore): void;
    /**
     * Adds metadata to the specified persistent store.
     * @paramLabel _
     * @paramLabel for
     */
    setMetadata(param1: , _for: CoreData.NSPersistentStore): void;
    /**
     * Returns the metadata for the specified persistent store.
     * @paramLabel for
     */
    metadata(_for: CoreData.NSPersistentStore): ;
    /**
     * Returns the actual object ID for the specified URI representation of that ID.
     * @paramLabel forURIRepresentation
     */
    managedObjectID(forURIRepresentation: Foundation.URL): CoreData.NSManagedObjectID;
    /**
     * Executes a request on each of the coordinator’s persistent stores.
     * @paramLabel _
     * @paramLabel with
     */
    execute(param1: CoreData.NSPersistentStoreRequest, _with: CoreData.NSManagedObjectContext): any;
    /**
     * A dictionary of registered store types.
     */
    static registeredStoreTypes: 
    /**
     * Registers a persistent store subclass using the specified store type.
     * @paramLabel _
     * @paramLabel forStoreType
     */
    static registerStoreClass(param1: Swift.AnyObject.Type, forStoreType: Swift.String): void;
    /**
     * Returns metadata for a specific type of persistent store at the provided location.
     * @paramLabel ofType
     * @paramLabel at
     * @paramLabel options
     */
    static metadataForPersistentStore(ofType: Swift.String, at: Foundation.URL, options: ): ;
    /**
     * Adds metadata to the specified persistent store.
     * @paramLabel _
     * @paramLabel forPersistentStoreOfType
     * @paramLabel at
     * @paramLabel options
     */
    static setMetadata(param1: , forPersistentStoreOfType: Swift.String, at: Foundation.URL, options: ): void;
    /**
     * Changes the location and, if necessary, the store type of the specified persistent store.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel options
     * @paramLabel withType
     */
    migratePersistentStore(param1: CoreData.NSPersistentStore, to: Foundation.URL, options: , withType: Swift.String): CoreData.NSPersistentStore;
    /**
     * Deletes a specific type of persistent store at the provided location.
     * @paramLabel at
     * @paramLabel ofType
     * @paramLabel options
     */
    destroyPersistentStore(at: Foundation.URL, ofType: Swift.String, options: ): void;
    /**
     * Replaces one persistent store with another.
     * @paramLabel at
     * @paramLabel destinationOptions
     * @paramLabel withPersistentStoreFrom
     * @paramLabel sourceOptions
     * @paramLabel ofType
     */
    replacePersistentStore(at: Foundation.URL, destinationOptions: , withPersistentStoreFrom: Foundation.URL, sourceOptions: , ofType: Swift.String): void;
    /**
     * Asynchronously executes the closure on the coordinator's queue.
     * @paramLabel _
     */
    perform(param1: (param0: void)=> void): void;
    /**
     * Executes the closure on the coordinator's queue and waits for it to finish.
     * @paramLabel _
     */
    performAndWait(param1: (param0: void)=> void): void;
    /**
     * Returns a single persistent history token for the specified persistent stores.
     * @paramLabel fromStores
     */
    currentPersistentHistoryToken(fromStores: any[]): CoreData.NSPersistentHistoryToken;
    /**
     * Attempts to acquire a lock.
     */
    lock(): void;
    /**
     * Relinquishes a previously acquired lock.
     */
    unlock(): void;
    /**
     * Attempts to acquire a lock.
     */
    tryLock(): Swift.Bool;
    /**
     * Returns metadata for a specific type of persistent store at the provided location.
     * @paramLabel ofType
     * @paramLabel at
     */
    static metadataForPersistentStore(ofType: Swift.String, at: Foundation.URL): ;
    /**
     * Adds metadata to the specified persistent store.
     * @paramLabel _
     * @paramLabel forPersistentStoreOfType
     * @paramLabel at
     */
    static setMetadata(param1: , forPersistentStoreOfType: Swift.String, at: Foundation.URL): void;
    /**
     * Deletes all ubiquitous content for all peers for the persistent store at a given URL and also delete the local store file. 
     * @paramLabel at
     * @paramLabel options
     */
    static removeUbiquitousContentAndPersistentStore(at: Foundation.URL, options: ): void;
    /**
     * Creates a persistent store coordinator with the specified managed object model.
     */
    constructor();
    /**
     * Creates a persistent store using the provided description and adds it to the coordinator.
     * @paramLabel type
     * @paramLabel configuration
     * @paramLabel at
     * @paramLabel options
     */
    addPersistentStore(type: CoreData.NSPersistentStore.StoreType, configuration: Swift.String, at: Foundation.URL, options: ): CoreData.NSPersistentStore;
    /**
     * Registers a persistent store subclass using the specified store type.
     * @paramLabel _
     * @paramLabel type
     */
    static registerStoreClass(param1: Swift.AnyObject.Type, type: CoreData.NSPersistentStore.StoreType): void;
    /**
     * Returns metadata for a specific type of persistent store at the provided location.
     * @paramLabel type
     * @paramLabel at
     * @paramLabel options
     */
    static metadataForPersistentStore(type: CoreData.NSPersistentStore.StoreType, at: Foundation.URL, options: ): ;
    /**
     * Adds metadata to the specified persistent store.
     * @paramLabel _
     * @paramLabel type
     * @paramLabel at
     * @paramLabel options
     */
    static setMetadata(param1: , type: CoreData.NSPersistentStore.StoreType, at: Foundation.URL, options: ): void;
    /**
     * Changes the location and, if necessary, the store type of the specified persistent store.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel options
     * @paramLabel type
     */
    migratePersistentStore(param1: CoreData.NSPersistentStore, to: Foundation.URL, options: , type: CoreData.NSPersistentStore.StoreType): CoreData.NSPersistentStore;
    /**
     * Deletes a specific type of persistent store at the provided location.
     * @paramLabel at
     * @paramLabel type
     * @paramLabel options
     */
    destroyPersistentStore(at: Foundation.URL, type: CoreData.NSPersistentStore.StoreType, options: ): void;
    /**
     * Replaces one persistent store with another.
     * @paramLabel at
     * @paramLabel destinationOptions
     * @paramLabel withPersistentStoreFrom
     * @paramLabel sourceOptions
     * @paramLabel type
     */
    replacePersistentStore(at: Foundation.URL, destinationOptions: , withPersistentStoreFrom: Foundation.URL, sourceOptions: , type: CoreData.NSPersistentStore.StoreType): void;
    /**
     * Executes the closure on the coordinator's queue and waits for it to finish.
     * @paramLabel _
     */
    performAndWait<T>(param1: (param0: void)=> T): T;
    /**
     * Asynchronously executes the closure on the coordinator's queue.
     * @paramLabel _
     */
    perform<T>(param1: (param0: void)=> T): T;
}