import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class NSCache<KeyType, ObjectType> extends ObjectiveC.NSObject{
    /**
     * The name of the cache.
     */
    name: Swift.String
    /**
     * The cache’s delegate.
     */
    delegate: Foundation.NSCacheDelegate
    /**
     * Returns the value associated with a given key.
     * @paramLabel forKey
     */
    object<KeyType, ObjectType>(forKey: KeyType): ObjectType;
    /**
     * Sets the value of the specified key in the cache, and associates the key-value pair with the specified cost.
     * @paramLabel _
     * @paramLabel forKey
     */
    setObject<KeyType, ObjectType>(param1: ObjectType, forKey: KeyType): void;
    /**
     * Sets the value of the specified key in the cache, and associates the key-value pair with the specified cost.
     * @paramLabel _
     * @paramLabel forKey
     * @paramLabel cost
     */
    setObject<KeyType, ObjectType>(param1: ObjectType, forKey: KeyType, cost: Swift.Int): void;
    /**
     * Removes the value of the specified key in the cache.
     * @paramLabel forKey
     */
    removeObject<KeyType, ObjectType>(forKey: KeyType): void;
    /**
     * Empties the cache.
     */
    removeAllObjects<KeyType, ObjectType>(): void;
    /**
     * The maximum total cost that the cache can hold before it starts evicting objects.
     */
    totalCostLimit: Swift.Int
    /**
     * The maximum number of objects the cache should hold.
     */
    countLimit: Swift.Int
    /**
     * Whether the cache will automatically evict discardable-content objects whose content has been discarded.
     */
    evictsObjectsWithDiscardedContent: Swift.Bool
    constructor<KeyType, ObjectType>();
}