import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';

/**
 * An object that customizes how a store description aligns with a CloudKit database.
 */
export class NSPersistentCloudKitContainerOptions extends ObjectiveC.NSObject{
    /**
     * The identifier of the CloudKit container associated with a given store description.
     */
    containerIdentifier: Swift.String
    /**
     * Initializes container options using the given CloudKit container identifier.
     * @paramLabel containerIdentifier
     */
    constructor(containerIdentifier: Swift.String);
}