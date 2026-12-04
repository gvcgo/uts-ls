import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * Options that control the behavior when promoting the container’s schema to CloudKit.
 */
export class NSPersistentCloudKitContainerSchemaInitializationOptions{
    /**
     * Creates the schema initialization options using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * A flag that indicates the container validates the model and generates the records, but doesn’t upload them to CloudKit.
     */
    static dryRun: CoreData.NSPersistentCloudKitContainerSchemaInitializationOptions
    /**
     * Prints the generated records to the console.
     */
    static printSchema: CoreData.NSPersistentCloudKitContainerSchemaInitializationOptions
}