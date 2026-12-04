import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A migration manager instance that performs a migration of data from one persistent store to another using a given mapping model.
 */
export class NSMigrationManager extends ObjectiveC.NSObject{
    /**
     * Initializes a migration manager instance with given source and destination models.
     * @paramLabel sourceModel
     * @paramLabel destinationModel
     */
    constructor(sourceModel: CoreData.NSManagedObjectModel, destinationModel: CoreData.NSManagedObjectModel);
    /**
     * Migrates the source store to the destination using the specified mapping model.
     * @paramLabel from
     * @paramLabel sourceType
     * @paramLabel options
     * @paramLabel with
     * @paramLabel toDestinationURL
     * @paramLabel destinationType
     * @paramLabel destinationOptions
     */
    migrateStore(from: Foundation.URL, sourceType: Swift.String, options: , _with: CoreData.NSMappingModel, toDestinationURL: Foundation.URL, destinationType: Swift.String, destinationOptions: ): void;
    /**
     * A Boolean value that indicates whether the migration manager tries to use a store specific migration manager to perform the  migration.
     */
    usesStoreSpecificMigrationManager: Swift.Bool
    /**
     * Resets the association tables for the migration.
     */
    reset(): void;
    /**
     * The mapping model for the migration manager.
     */
    mappingModel: CoreData.NSMappingModel
    /**
     * The source model for the migration manager.
     */
    sourceModel: CoreData.NSManagedObjectModel
    /**
     * The destination model for the migration manager.
     */
    destinationModel: CoreData.NSManagedObjectModel
    /**
     * The managed object context the migration manager uses for reading the source persistent store.
     */
    sourceContext: CoreData.NSManagedObjectContext
    /**
     * The managed object context the migration manager uses for writing the destination persistent store.
     */
    destinationContext: CoreData.NSManagedObjectContext
    /**
     * Returns the entity description for the source entity of a given entity mapping.
     * @paramLabel for
     */
    sourceEntity(_for: CoreData.NSEntityMapping): CoreData.NSEntityDescription;
    /**
     * Returns the entity description for the destination entity of a given entity mapping.
     * @paramLabel for
     */
    destinationEntity(_for: CoreData.NSEntityMapping): CoreData.NSEntityDescription;
    /**
     * Associates a given source managed object instance with an array of destination instances for a given property mapping.
     * @paramLabel sourceInstance
     * @paramLabel withDestinationInstance
     * @paramLabel for
     */
    associate(sourceInstance: CoreData.NSManagedObject, withDestinationInstance: CoreData.NSManagedObject, _for: CoreData.NSEntityMapping): void;
    /**
     * Returns the managed object instances created in the destination store for the named entity mapping for the given array of source instances.
     * @paramLabel forEntityMappingName
     * @paramLabel sourceInstances
     */
    destinationInstances(forEntityMappingName: Swift.String, sourceInstances: CoreData.NSManagedObject[]): CoreData.NSManagedObject[];
    /**
     * Returns the managed object instances in the source store used to create the given destination instances for the passed in property mapping.
     * @paramLabel forEntityMappingName
     * @paramLabel destinationInstances
     */
    sourceInstances(forEntityMappingName: Swift.String, destinationInstances: CoreData.NSManagedObject[]): CoreData.NSManagedObject[];
    /**
     * The entity mapping currently being processed.
     */
    currentEntityMapping: CoreData.NSEntityMapping
    /**
     * A number between 
 and 
 that indicates the proportion of completeness of the migration.
     */
    migrationProgress: Swift.Float
    /**
     * The user info for the migration manager.
     */
    userInfo: 
    /**
     * Cancels the migration with a given error.
     * @paramLabel _
     */
    cancelMigrationWithError(param1: Error): void;
    /**
     * Initializes a migration manager instance with given source and destination models.
     */
    constructor();
    /**
     * Migrates the source store to the destination using the specified mapping model.
     * @paramLabel from
     * @paramLabel type
     * @paramLabel options
     * @paramLabel mapping
     * @paramLabel to
     * @paramLabel type
     * @paramLabel options
     */
    migrateStore(from: Foundation.URL, type: CoreData.NSPersistentStore.StoreType, options: , mapping: CoreData.NSMappingModel, to: Foundation.URL, type: CoreData.NSPersistentStore.StoreType, options: ): void;
}