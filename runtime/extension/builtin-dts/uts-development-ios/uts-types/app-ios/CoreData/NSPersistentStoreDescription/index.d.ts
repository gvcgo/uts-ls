import * as CoreData from 'CoreData';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A description object used to create and load a persistent store.
 */
export class NSPersistentStoreDescription extends ObjectiveC.NSObject{
    /**
     * The type of store this description represents.
     */
    type: Swift.String
    /**
     * The name of the configuration used by this store.
     */
    configuration: Swift.String
    /**
     * The URL that the store will use for its location.
     */
    url: Foundation.URL
    /**
     * A dictionary representation of the options set on the associated persistent store.
     */
    options: 
    /**
     * Sets an option on the store.
     * @paramLabel _
     * @paramLabel forKey
     */
    setOption(param1: ObjectiveC.NSObject, forKey: Swift.String): void;
    /**
     * A flag that indicates whether this store will be read-only.
     */
    isReadOnly: Swift.Bool
    /**
     * The connection timeout for the associated store.
     */
    timeout: Swift.Double
    /**
     * The SQLite pragmas set for the associated persistent store. (read-only)
     */
    sqlitePragmas: 
    /**
     * Allows you to set pragmas for the SQLite store.
     * @paramLabel _
     * @paramLabel forPragmaNamed
     */
    setValue(param1: ObjectiveC.NSObject, forPragmaNamed: Swift.String): void;
    /**
     * A flag that determines whether the store is added asynchronously.
     */
    shouldAddStoreAsynchronously: Swift.Bool
    /**
     * A flag indicating whether the associated persistent store should be migrated automatically.
     */
    shouldMigrateStoreAutomatically: Swift.Bool
    /**
     * A flag indicating whether a mapping model should be created automatically.
     */
    shouldInferMappingModelAutomatically: Swift.Bool
    /**
     * Initializes the receiver with a URL for the store.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes the receiver with a URL for the store.
     */
    constructor();
    /**
     * Options that customize how this store description aligns with a CloudKit database.
     */
    cloudKitContainerOptions: CoreData.NSPersistentCloudKitContainerOptions
}