export * from "./ScheduledTaskType"
export * from "./ConcurrencyType"
export * from "./NotificationKey"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * An object space to manipulate and track changes to managed objects.
 */
export class NSManagedObjectContext extends ObjectiveC.NSObject{
    static new(): NSManagedObjectContext;
    /**
     * Creates a context that uses the specified concurrency type.
     */
    constructor();
    /**
     * Creates a context that uses the specified concurrency type.
     * @paramLabel concurrencyType
     */
    constructor(concurrencyType: CoreData.NSManagedObjectContextConcurrencyType);
    /**
     * Asynchronously performs the specified block on the context’s queue.
     * @paramLabel _
     */
    perform(param1: (param0: void)=> void): void;
    /**
     * Synchronously performs the specified block on the context’s queue.
     * @paramLabel _
     */
    performAndWait(param1: (param0: void)=> void): void;
    /**
     * The persistent store coordinator of the context.
     */
    persistentStoreCoordinator: CoreData.NSPersistentStoreCoordinator
    /**
     * The parent of the context.
     */
    parent: CoreData.NSManagedObjectContext
    /**
     * The developer-provided name of the context.
     */
    name: Swift.String
    /**
     * The object that provides undo support for the context.
     */
    undoManager: Foundation.UndoManager
    /**
     * A Boolean value that indicates whether the context has uncommitted changes.
     */
    hasChanges: Swift.Bool
    /**
     * The user information for the context.
     */
    userInfo: Foundation.NSMutableDictionary
    /**
     * The concurrency type for the context.
     */
    concurrencyType: CoreData.NSManagedObjectContextConcurrencyType
    /**
     * Returns an object that exists in the context.
     * @paramLabel for
     */
    registeredObject(_for: CoreData.NSManagedObjectID): CoreData.NSManagedObject;
    /**
     * Returns either an existing object from the context or a fault that represents that object.
     * @paramLabel with
     */
    object(_with: CoreData.NSManagedObjectID): CoreData.NSManagedObject;
    /**
     * Returns an existing object from either the context or the persistent store.
     * @paramLabel with
     */
    existingObject(_with: CoreData.NSManagedObjectID): CoreData.NSManagedObject;
    /**
     * Returns the number of objects the specified request fetches when it executes.
     * @paramLabel for
     */
    count(_for: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>): Swift.Int;
    /**
     * Passes a request to the persistent store without affecting the contents of the managed object context, and returns a persistent store result.
     * @paramLabel _
     */
    execute(param1: CoreData.NSPersistentStoreRequest): CoreData.NSPersistentStoreResult;
    /**
     * Registers an object to be inserted in the context’s persistent store the next time changes are saved.
     * @paramLabel _
     */
    insert(param1: CoreData.NSManagedObject): void;
    /**
     * Specifies an object that should be removed from its persistent store when changes are committed.
     * @paramLabel _
     */
    delete(param1: CoreData.NSManagedObject): void;
    /**
     * Updates the persistent properties of a managed object to use the latest values from the persistent store.
     * @paramLabel _
     * @paramLabel mergeChanges
     */
    refresh(param1: CoreData.NSManagedObject, mergeChanges: Swift.Bool): void;
    /**
     * Marks an object for conflict detection. 
     * @paramLabel for
     */
    detectConflicts(_for: CoreData.NSManagedObject): void;
    /**
     * Allows a context that has registered as an observer of a value to be notified of a change to that value.
     * @paramLabel forKeyPath
     * @paramLabel of
     * @paramLabel change
     * @paramLabel context
     */
    observeValue(forKeyPath: Swift.String, of: any, change: , context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Forces the context to process changes to the object graph.
     */
    processPendingChanges(): void;
    /**
     * Specifies the store in which a newly inserted object will be saved.
     * @paramLabel _
     * @paramLabel to
     */
    assign(param1: any, to: CoreData.NSPersistentStore): void;
    /**
     * The set of objects that have been inserted into the context but not yet saved in a persistent store.
     */
    insertedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * The set of objects registered with the context that have uncommitted changes.
     */
    updatedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * The set of objects that will be removed from their persistent store during the next save operation.
     */
    deletedObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * The set of registered managed objects in the context.
     */
    registeredObjects: Swift.Set<CoreData.NSManagedObject>
    /**
     * Sends an undo message to the context’s undo manager, asking it to reverse the latest uncommitted changes applied to objects in the object graph.
     */
    undo(): void;
    /**
     * Sends a redo message to the context’s undo manager, asking it to reverse the latest undo operation applied to objects in the object graph.
     */
    redo(): void;
    /**
     * Returns the context to its base state.
     */
    reset(): void;
    /**
     * Removes everything from the undo stack, discards all insertions and deletions, and restores updated objects to their last committed values.
     */
    rollback(): void;
    /**
     * Attempts to commit unsaved changes to registered objects to the context’s parent store.
     */
    save(): void;
    /**
     * Refreshes all of the registered managed objects in the context.
     */
    refreshAllObjects(): void;
    /**
     * Attempts to acquire a lock on the context.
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
     * A Boolean value that indicates whether the context propagates deletes at the end of the event in which a change was made.
     */
    propagatesDeletesAtEndOfEvent: Swift.Bool
    /**
     * A Boolean value that indicates whether the context keeps strong references to all registered managed objects.
     */
    retainsRegisteredObjects: Swift.Bool
    /**
     * A Boolean value that determines whether the context turns inaccessible faults into deleted objects.
     */
    shouldDeleteInaccessibleFaults: Swift.Bool
    /**
     * Creates a log of the inaccessible fault.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel triggeredByProperty
     */
    shouldHandleInaccessibleFault(param1: CoreData.NSManagedObject, _for: CoreData.NSManagedObjectID, triggeredByProperty: CoreData.NSPropertyDescription): Swift.Bool;
    /**
     * The maximum length of time that may have elapsed since the store previously fetched data before fulfilling a fault issues a new fetch.
     */
    stalenessInterval: Swift.Double
    /**
     * The merge policy of the context.
     */
    mergePolicy: any
    /**
     * Converts to permanent IDs the object IDs of the objects in a given array.
     * @paramLabel for
     */
    obtainPermanentIDs(_for: CoreData.NSManagedObject[]): void;
    /**
     * Merges the changes specified in a given notification.
     * @paramLabel fromContextDidSave
     */
    mergeChanges(fromContextDidSave: Foundation.Notification): void;
    /**
     * Merges the changes specified in a given notification.
     * @paramLabel fromRemoteContextSave
     * @paramLabel into
     */
    static mergeChanges(fromRemoteContextSave: , into: CoreData.NSManagedObjectContext[]): void;
    /**
     * Returns the token associated with the query generation currently in use by this context.
     */
    queryGenerationToken: CoreData.NSQueryGenerationToken
    /**
     * Sets the query generation this context should use.
     * @paramLabel _
     */
    setQueryGenerationFrom(param1: CoreData.NSQueryGenerationToken): void;
    /**
     * A Boolean value that indicates whether the context automatically merges changes saved to its persistent store coordinator or parent context.
     */
    automaticallyMergesChangesFromParent: Swift.Bool
    /**
     * The author for the context that is used as an identifier in persistent history transactions.
     */
    transactionAuthor: Swift.String
    /**
     * Returns an array of objects that meet the criteria of the specified fetch request.
     * @paramLabel _
     */
    fetch<T>(param1: CoreData.NSFetchRequest<T>): T[];
    /**
     * Returns an array of objects that meet the criteria of the specified fetch request.
     * @paramLabel _
     */
    fetch(param1: CoreData.NSFetchRequest<CoreData.NSFetchRequestResult>): any[];
    /**
     * Returns the number of objects the specified request fetches when it executes.
     * @paramLabel for
     */
    count<T>(_for: CoreData.NSFetchRequest<T>): Swift.Int;
    /**
     * A notification that the context is about to save.
     */
    static willSaveObjectsNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the context completes a save.
     */
    static didSaveObjectsNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the context completes a save.
     */
    static didChangeObjectsNotification: Foundation.NSNotification.Name
    /**
     * A notification that posts when the context saves changes.
     */
    static didSaveObjectIDsNotification: Foundation.NSNotification.Name
    /**
     * A notification that a posts when changes to managed objects with the specified object identifiers merge into the context.
     */
    static didMergeChangesObjectIDsNotification: Foundation.NSNotification.Name
    /**
     * Creates a context that uses the specified concurrency type.
     * @paramLabel _
     */
    constructor(param1: CoreData.NSManagedObjectContext.ConcurrencyType);
    /**
     * Synchronously performs the specified block on the context’s queue.
     * @paramLabel _
     */
    performAndWait<T>(param1: (param0: void)=> T): T;
    /**
     * Asynchronously performs the specified block on the context’s queue.
     * @paramLabel schedule
     * @paramLabel _
     */
    perform<T>(schedule: CoreData.NSManagedObjectContext.ScheduledTaskType, param2: (param0: void)=> T): T;
}