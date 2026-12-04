import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * An encapsulation of conflicts that occur during an attempt to save changes in a managed object context.
 */
export class NSMergeConflict extends ObjectiveC.NSObject{
    /**
     * The source object for the conflict.
     */
    sourceObject: CoreData.NSManagedObject
    /**
     * A dictionary containing the values of the source object.
     */
    objectSnapshot: 
    /**
     * A dictionary containing the values of the source object held in the persistent store coordinator layer.
     */
    cachedSnapshot: 
    /**
     * A dictionary containing the values of the source object held in the persistent store.
     */
    persistedSnapshot: 
    /**
     * The new version number for the change.
     */
    newVersionNumber: Swift.Int
    /**
     * The old version number for the change.
     */
    oldVersionNumber: Swift.Int
    /**
     * Initializes a merge conflict.
     * @paramLabel source
     * @paramLabel newVersion
     * @paramLabel oldVersion
     * @paramLabel cachedSnapshot
     * @paramLabel persistedSnapshot
     */
    constructor(source: CoreData.NSManagedObject, newVersion: Swift.Int, oldVersion: Swift.Int, cachedSnapshot: , persistedSnapshot: );
}