import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NSHashTable<ObjectType> extends ObjectiveC.NSObject{
    /**
     * Returns a hash table with given pointer functions options.
     * @paramLabel options
     * @paramLabel capacity
     */
    constructor<ObjectType>(options: Foundation.NSPointerFunctions.Options, capacity: Swift.Int);
    /**
     * Returns a hash table with given pointer functions options.
     * @paramLabel pointerFunctions
     * @paramLabel capacity
     */
    constructor<ObjectType>(pointerFunctions: Foundation.NSPointerFunctions, capacity: Swift.Int);
    /**
     * Returns a hash table with given pointer functions options.
     * @paramLabel options
     */
    constructor<ObjectType>(options: Foundation.NSPointerFunctions.Options);
    /**
     * Returns a new hash table for storing weak references to its contents.
     */
    static weakObjects<ObjectType>(): Foundation.NSHashTable<ObjectType>;
    /**
     * The pointer functions for the hash table.
     */
    pointerFunctions: Foundation.NSPointerFunctions
    /**
     * The number of elements in the hash table.
     */
    count: Swift.Int
    /**
     * Determines whether the hash table contains a given object, and returns that object if it is present
     * @paramLabel _
     */
    member<ObjectType>(param1: ObjectType): ObjectType;
    /**
     * Returns an enumerator object that lets you access each object in the hash table.
     */
    objectEnumerator<ObjectType>(): Foundation.NSEnumerator;
    /**
     * Adds a given object to the hash table.
     * @paramLabel _
     */
    add<ObjectType>(param1: ObjectType): void;
    /**
     * Removes a given object from the hash table.
     * @paramLabel _
     */
    remove<ObjectType>(param1: ObjectType): void;
    /**
     * Removes all objects from the hash table.
     */
    removeAllObjects<ObjectType>(): void;
    /**
     * The hash table’s members.
     */
    allObjects: ObjectType[]
    /**
     * One of the objects in the hash table.
     */
    anyObject: ObjectType
    /**
     * Returns a Boolean value that indicates whether the hash table contains a given object.
     * @paramLabel _
     */
    contains<ObjectType>(param1: ObjectType): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a given hash table intersects with the receiving hash table.
     * @paramLabel _
     */
    intersects<ObjectType>(param1: Foundation.NSHashTable<ObjectType>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a given hash table is equal to the receiving hash table.
     * @paramLabel to
     */
    isEqual<ObjectType>(to: Foundation.NSHashTable<ObjectType>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether every element in the receiving hash table is also present in another given hash table.
     * @paramLabel of
     */
    isSubset<ObjectType>(of: Foundation.NSHashTable<ObjectType>): Swift.Bool;
    /**
     * Removes from the receiving hash table each element that isn’t a member of another given hash table.
     * @paramLabel _
     */
    intersect<ObjectType>(param1: Foundation.NSHashTable<ObjectType>): void;
    /**
     * Adds each element in another given hash table to the receiving hash table, if not present.
     * @paramLabel _
     */
    union<ObjectType>(param1: Foundation.NSHashTable<ObjectType>): void;
    /**
     * Removes each element in another given hash table from the receiving hash table, if present.
     * @paramLabel _
     */
    minus<ObjectType>(param1: Foundation.NSHashTable<ObjectType>): void;
    /**
     * A set that contains the hash table’s members.
     */
    setRepresentation: Swift.Set<Swift.AnyHashable>
    /**
     * Returns a hash table with given pointer functions options.
     */
    constructor<ObjectType>();
}