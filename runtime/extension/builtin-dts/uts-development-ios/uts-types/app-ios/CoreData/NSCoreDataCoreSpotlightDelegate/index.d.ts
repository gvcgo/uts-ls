import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

/**
 * A set of methods that enable integration with Core Spotlight.
 */
export class NSCoreDataCoreSpotlightDelegate extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether Core Data is currently updating the Core Spotlight index with the persistent store’s entities.
     */
    isIndexingEnabled: Swift.Bool
    /**
     * Returns the domain identifier.
     */
    domainIdentifier(): Swift.String;
    /**
     * Returns the index’s name.
     */
    indexName(): Swift.String;
    /**
     * Creates a Core Spotlight delegate with the specified store description and managed object model.
     * @paramLabel forStoreWith
     * @paramLabel coordinator
     */
    constructor(forStoreWith: CoreData.NSPersistentStoreDescription, coordinator: CoreData.NSPersistentStoreCoordinator);
    /**
     * Creates a Core Spotlight delegate with the specified store description and managed object model.
     * @paramLabel forStoreWith
     * @paramLabel model
     */
    constructor(forStoreWith: CoreData.NSPersistentStoreDescription, model: CoreData.NSManagedObjectModel);
    /**
     * Starts the indexing of the store’s entities.
     */
    startSpotlightIndexing(): void;
    /**
     * Stops the indexing of the store’s entities.
     */
    stopSpotlightIndexing(): void;
    /**
     * Deletes all searchable items from the configured index.
     * @paramLabel completionHandler
     */
    deleteSpotlightIndex(completionHandler: (param0: (Error))=> void): void;
    /**
     * Deletes all searchable items from the configured index.
     */
    deleteSpotlightIndex(): void;
    /**
     * The notification the delegate posts after Spotlight updates the index.
     */
    static indexDidUpdateNotification: Foundation.NSNotification.Name
}