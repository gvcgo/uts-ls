import * as ObjectiveC from 'ObjectiveC';
import * as CoreData from 'CoreData';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A container that encapsulates the Core Data stack in your app.
 */
export class NSPersistentContainer extends ObjectiveC.NSObject{
    /**
     * Returns the location of the directory that contains the persistent stores.
     */
    static defaultDirectoryURL(): Foundation.URL;
    /**
     * The container’s name.
     */
    name: Swift.String
    /**
     * The main queue’s managed object context.
     */
    viewContext: CoreData.NSManagedObjectContext
    /**
     * The container’s managed object model.
     */
    managedObjectModel: CoreData.NSManagedObjectModel
    /**
     * The container’s persistent store coordinator.
     */
    persistentStoreCoordinator: CoreData.NSPersistentStoreCoordinator
    /**
     * The descriptions of the container’s persistent stores.
     */
    persistentStoreDescriptions: CoreData.NSPersistentStoreDescription[]
    /**
     * Create a container with the specified name and managed object model.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * Create a container with the specified name and managed object model.
     * @paramLabel name
     * @paramLabel managedObjectModel
     */
    constructor(name: Swift.String, managedObjectModel: CoreData.NSManagedObjectModel);
    /**
     * Loads the persistent stores.
     * @paramLabel completionHandler
     */
    loadPersistentStores(completionHandler: (param0: [CoreData.NSPersistentStoreDescription, Error])=> void): void;
    /**
     * Returns a new managed object context that executes on a private queue.
     */
    newBackgroundContext(): CoreData.NSManagedObjectContext;
    /**
     * Executes a closure on a private queue using an ephemeral managed object context.
     * @paramLabel _
     */
    performBackgroundTask(param1: (param0: (CoreData.NSManagedObjectContext))=> void): void;
    /**
     * Create a container with the specified name and managed object model.
     */
    constructor();
    /**
     * The location of the directory that contains the persistent stores.
     */
    static defaultDirectoryURL: Foundation.URL
    /**
     * Executes a closure on a private queue using an ephemeral managed object context.
     * @paramLabel _
     */
    performBackgroundTask<T>(param1: (param0: (CoreData.NSManagedObjectContext))=> T): T;
}