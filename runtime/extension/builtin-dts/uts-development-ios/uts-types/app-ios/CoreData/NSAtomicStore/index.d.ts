import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreData from 'CoreData';

/**
 * An abstract superclass that you subclass to create a Core Data atomic store.
 */
export class NSAtomicStore extends CoreData.NSPersistentStore{
    /**
     * Creates an atomic store at the specified location.
     * @paramLabel persistentStoreCoordinator
     * @paramLabel configurationName
     * @paramLabel at
     * @paramLabel options
     */
    constructor(persistentStoreCoordinator: CoreData.NSPersistentStoreCoordinator, configurationName: Swift.String, at: Foundation.URL, options: );
    /**
     * Loads the cache nodes for the receiver.
     */
    load(): void;
    /**
     * Saves the cache nodes.
     */
    save(): void;
    /**
     * Returns a new cache node for a given managed object.
     * @paramLabel for
     */
    newCacheNode(_for: CoreData.NSManagedObject): CoreData.NSAtomicStoreCacheNode;
    /**
     * Updates the given cache node using the values in a given managed object.  
     * @paramLabel _
     * @paramLabel from
     */
    updateCacheNode(param1: CoreData.NSAtomicStoreCacheNode, from: CoreData.NSManagedObject): void;
    /**
     * Returns the set of cache nodes registered with the receiver.
     */
    cacheNodes(): Swift.Set<CoreData.NSAtomicStoreCacheNode>;
    /**
     * Registers a set of cache nodes with the receiver.
     * @paramLabel _
     */
    addCacheNodes(param1: Swift.Set<CoreData.NSAtomicStoreCacheNode>): void;
    /**
     * Method invoked before the store removes the given collection of cache nodes.
     * @paramLabel _
     */
    willRemoveCacheNodes(param1: Swift.Set<CoreData.NSAtomicStoreCacheNode>): void;
    /**
     * Returns the cache node for a given managed object ID.  
     * @paramLabel for
     */
    cacheNode(_for: CoreData.NSManagedObjectID): CoreData.NSAtomicStoreCacheNode;
    /**
     * Returns a managed object ID from the reference data for a specified entity.
     * @paramLabel for
     * @paramLabel withReferenceObject
     */
    objectID(_for: CoreData.NSEntityDescription, withReferenceObject: any): CoreData.NSManagedObjectID;
    /**
     * Returns a new reference object for a given managed object.
     * @paramLabel for
     */
    newReferenceObject(_for: CoreData.NSManagedObject): any;
    /**
     * Returns the reference object for a given managed object ID.
     * @paramLabel for
     */
    referenceObject(_for: CoreData.NSManagedObjectID): any;
}