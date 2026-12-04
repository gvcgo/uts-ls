import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';

/**
 * A policy instance that customizes the migration process for an entity mapping.
 */
export class NSEntityMigrationPolicy extends ObjectiveC.NSObject{
    /**
     * Sets up state information before the start of a given entity mapping.
     * @paramLabel _
     * @paramLabel with
     */
    begin(param1: CoreData.NSEntityMapping, _with: CoreData.NSMigrationManager): void;
    /**
     * Creates the destination instance(s) for a given source instance.
     * @paramLabel forSource
     * @paramLabel in
     * @paramLabel manager
     */
    createDestinationInstances(forSource: CoreData.NSManagedObject, _in: CoreData.NSEntityMapping, manager: CoreData.NSMigrationManager): void;
    /**
     * Indicates the end of the instance creation stage for the specified entity mapping, and the precursor to the next migration stage.
     * @paramLabel forMapping
     * @paramLabel manager
     */
    endInstanceCreation(forMapping: CoreData.NSEntityMapping, manager: CoreData.NSMigrationManager): void;
    /**
     * Constructs the relationships between the newly-created destination instances.
     * @paramLabel forDestination
     * @paramLabel in
     * @paramLabel manager
     */
    createRelationships(forDestination: CoreData.NSManagedObject, _in: CoreData.NSEntityMapping, manager: CoreData.NSMigrationManager): void;
    /**
     * Indicates the end of the relationship creation stage for the specified entity mapping.
     * @paramLabel forMapping
     * @paramLabel manager
     */
    endRelationshipCreation(forMapping: CoreData.NSEntityMapping, manager: CoreData.NSMigrationManager): void;
    /**
     * Provides the option to perform custom validation on migrated objects during the validation stage of the entity migration policy.
     * @paramLabel forMapping
     * @paramLabel manager
     */
    performCustomValidation(forMapping: CoreData.NSEntityMapping, manager: CoreData.NSMigrationManager): void;
    /**
     * Performs cleanup at the end of the migration, from any phase of the mapping.
     * @paramLabel _
     * @paramLabel manager
     */
    end(param1: CoreData.NSEntityMapping, manager: CoreData.NSMigrationManager): void;
    constructor();
}