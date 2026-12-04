import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * A concrete class used to represent basic nodes in a Core Data incremental store.
 */
export class NSIncrementalStoreNode extends ObjectiveC.NSObject{
    /**
     * Returns an object initialized with the given values.
     * @paramLabel objectID
     * @paramLabel withValues
     * @paramLabel version
     */
    constructor(objectID: CoreData.NSManagedObjectID, withValues: , version: Swift.UInt64);
    /**
     * Update the values and version to reflect new data being saved to or loaded from the external store.
     * @paramLabel withValues
     * @paramLabel version
     */
    update(withValues: , version: Swift.UInt64): void;
    /**
     * The object ID that identifies the data stored by the receiver.
     */
    objectID: CoreData.NSManagedObjectID
    /**
     * The version of data in the receiver.
     */
    version: Swift.UInt64
    /**
     * Returns the value for the given property.
     * @paramLabel for
     */
    value(_for: CoreData.NSPropertyDescription): any;
    /**
     * Returns an object initialized with the given values.
     */
    constructor();
}