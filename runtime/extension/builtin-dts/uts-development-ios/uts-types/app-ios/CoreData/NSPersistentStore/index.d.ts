export * from "./StoreType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The abstract base class for all Core Data persistent stores.
 */
export class NSPersistentStore extends ObjectiveC.NSObject{
    /**
     * Returns the metadata from the persistent store at the given URL.
     * @paramLabel with
     */
    static metadataForPersistentStore(_with: Foundation.URL): ;
    /**
     * Sets the metadata for the store at a given URL.
     * @paramLabel _
     * @paramLabel forPersistentStoreAt
     */
    static setMetadata(param1: , forPersistentStoreAt: Foundation.URL): void;
    /**
     * Returns the migration manager class for this store class.
     */
    static migrationManagerClass(): Swift.AnyObject.Type;
    /**
     * Returns a store initialized with the given arguments.
     * @paramLabel persistentStoreCoordinator
     * @paramLabel configurationName
     * @paramLabel at
     * @paramLabel options
     */
    constructor(persistentStoreCoordinator: CoreData.NSPersistentStoreCoordinator, configurationName: Swift.String, at: Foundation.URL, options: );
    /**
     * Instructs the persistent store to load its metadata.
     */
    loadMetadata(): void;
    /**
     * The persistent store coordinator that loads the persistent store.
     */
    persistentStoreCoordinator: CoreData.NSPersistentStoreCoordinator
    /**
     * The name of the managed object model configuration that creates the persistent store.
     */
    configurationName: Swift.String
    /**
     * The options that Core Data uses to create the store.
     */
    options: 
    /**
     * The URL for the persistent store.
     */
    url: Foundation.URL
    /**
     * The unique identifier for the persistent store.
     */
    identifier: Swift.String
    /**
     * The type string of the persistent store.
     */
    type: Swift.String
    /**
     * A Boolean value that indicates whether the persistent store is read-only.
     */
    isReadOnly: Swift.Bool
    /**
     * The metadata for the persistent store.
     */
    metadata: 
    /**
     * Invoked after the persistent store has been added to the persistent store coordinator.
     * @paramLabel to
     */
    didAdd(to: CoreData.NSPersistentStoreCoordinator): void;
    /**
     * Invoked before the persistent store is removed from the persistent store coordinator.
     * @paramLabel from
     */
    willRemove(from: CoreData.NSPersistentStoreCoordinator): void;
    /**
     * The spotlight exporter associated with this persistent store.
     */
    coreSpotlightExporter: CoreData.NSCoreDataCoreSpotlightDelegate
}