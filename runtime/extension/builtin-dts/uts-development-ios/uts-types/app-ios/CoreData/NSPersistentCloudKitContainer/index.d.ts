export * from "./Event"
export * from "./EventType"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A container that encapsulates the Core Data stack in your app, and mirrors select persistent stores to a CloudKit private database.
 */
export class NSPersistentCloudKitContainer extends CoreData.NSPersistentContainer{
    /**
     * Creates the CloudKit schema for all stores in the container that manage a CloudKit database.
     * @paramLabel options
     */
    initializeCloudKitSchema(options: CoreData.NSPersistentCloudKitContainerSchemaInitializationOptions): void;
    /**
     * Returns a Boolean value that indicates whether the user can modify the managed object’s underlying CloudKit record.
     * @paramLabel forManagedObjectWith
     */
    canUpdateRecord(forManagedObjectWith: CoreData.NSManagedObjectID): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the user can delete the managed object’s underlying CloudKit record.
     * @paramLabel forManagedObjectWith
     */
    canDeleteRecord(forManagedObjectWith: CoreData.NSManagedObjectID): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the user can modify the specified persistent store.
     * @paramLabel in
     */
    canModifyManagedObjects(_in: CoreData.NSPersistentStore): Swift.Bool;
    /**
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * @paramLabel name
     * @paramLabel managedObjectModel
     */
    constructor(name: Swift.String, managedObjectModel: CoreData.NSManagedObjectModel);
    constructor();
    /**
     * A notification that contains details about an event in a persistent CloudKit container.
     */
    static eventChangedNotification: Foundation.NSNotification.Name
    /**
     * The user info dictionary key for the persistent CloudKit container event.
     */
    static eventNotificationUserInfoKey: Swift.String
}