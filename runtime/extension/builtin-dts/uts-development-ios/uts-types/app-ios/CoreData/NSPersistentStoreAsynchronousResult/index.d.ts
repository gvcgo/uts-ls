import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A concrete class used to represent the results of an asynchronous request.
 */
export class NSPersistentStoreAsynchronousResult extends CoreData.NSPersistentStoreResult{
    /**
     * The managed object context for the result.
     */
    managedObjectContext: CoreData.NSManagedObjectContext
    /**
     * An error that contains details if the asynchronous fetch request fails.
     */
    operationError: Error
    /**
     * An object that reports progress for the asynchronous fetch request.
     */
    progress: Foundation.Progress
    /**
     * Cancels the asynchronous fetch request.
     */
    cancel(): void;
    constructor();
}