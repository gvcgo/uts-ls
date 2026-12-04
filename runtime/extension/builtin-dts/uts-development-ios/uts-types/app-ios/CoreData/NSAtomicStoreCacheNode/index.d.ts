import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreData from 'CoreData';

/**
 * A concrete class that you use to represent basic nodes in a Core Data atomic store.
 */
export class NSAtomicStoreCacheNode extends ObjectiveC.NSObject{
    /**
     * Returns a cache node for the given managed object ID.
     * @paramLabel objectID
     */
    constructor(objectID: CoreData.NSManagedObjectID);
    /**
     * The managed object ID of the node.
     */
    objectID: CoreData.NSManagedObjectID
    /**
     * The property cache dictionary of the node.
     */
    propertyCache: Foundation.NSMutableDictionary
    /**
     * Returns the value for a given key.
     * @paramLabel forKey
     */
    value(forKey: Swift.String): any;
    /**
     * Sets the value for the given key.
     * @paramLabel _
     * @paramLabel forKey
     */
    setValue(param1: any, forKey: Swift.String): void;
    /**
     * Returns a cache node for the given managed object ID.
     */
    constructor();
}