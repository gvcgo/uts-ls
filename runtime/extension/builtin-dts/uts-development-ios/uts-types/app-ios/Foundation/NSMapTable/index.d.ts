import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class NSMapTable<KeyType, ObjectType> extends ObjectiveC.NSObject{
    /**
     * Returns a map table, initialized with the given functions.
     * @paramLabel keyOptions
     * @paramLabel valueOptions
     * @paramLabel capacity
     */
    constructor<KeyType, ObjectType>(keyOptions: Foundation.NSPointerFunctions.Options, valueOptions: Foundation.NSPointerFunctions.Options, capacity: Swift.Int);
    /**
     * Returns a map table, initialized with the given functions.
     * @paramLabel keyPointerFunctions
     * @paramLabel valuePointerFunctions
     * @paramLabel capacity
     */
    constructor<KeyType, ObjectType>(keyPointerFunctions: Foundation.NSPointerFunctions, valuePointerFunctions: Foundation.NSPointerFunctions, capacity: Swift.Int);
    /**
     * Returns a map table, initialized with the given functions.
     * @paramLabel keyOptions
     * @paramLabel valueOptions
     */
    constructor<KeyType, ObjectType>(keyOptions: Foundation.NSPointerFunctions.Options, valueOptions: Foundation.NSPointerFunctions.Options);
    /**
     * Returns a new map table object which has strong references to the keys and values.
     */
    static strongToStrongObjects<KeyType, ObjectType>(): Foundation.NSMapTable<KeyType, ObjectType>;
    /**
     * Returns a new map table object which has weak references to the keys and strong references to the values.
     */
    static weakToStrongObjects<KeyType, ObjectType>(): Foundation.NSMapTable<KeyType, ObjectType>;
    /**
     * Returns a new map table object which has strong references to the keys and weak references to the values.
     */
    static strongToWeakObjects<KeyType, ObjectType>(): Foundation.NSMapTable<KeyType, ObjectType>;
    /**
     * Returns a new map table object which has weak references to the keys and values.
     */
    static weakToWeakObjects<KeyType, ObjectType>(): Foundation.NSMapTable<KeyType, ObjectType>;
    /**
     * The pointer functions the map table uses to manage keys.
     */
    keyPointerFunctions: Foundation.NSPointerFunctions
    /**
     * The pointer functions the map table uses to manage values.
     */
    valuePointerFunctions: Foundation.NSPointerFunctions
    /**
     * Returns a the value associated with a given key.
     * @paramLabel forKey
     */
    object<KeyType, ObjectType>(forKey: KeyType): ObjectType;
    /**
     * Removes a given key and its associated value from the map table.
     * @paramLabel forKey
     */
    removeObject<KeyType, ObjectType>(forKey: KeyType): void;
    /**
     * Adds a given key-value pair to the map table.
     * @paramLabel _
     * @paramLabel forKey
     */
    setObject<KeyType, ObjectType>(param1: ObjectType, forKey: KeyType): void;
    /**
     * The number of key-value pairs in the map table.
     */
    count: Swift.Int
    /**
     * Returns an enumerator object that lets you access each key in the map table.
     */
    keyEnumerator<KeyType, ObjectType>(): Foundation.NSEnumerator;
    /**
     * Returns an enumerator object that lets you access each value in the map table.
     */
    objectEnumerator<KeyType, ObjectType>(): Foundation.NSEnumerator;
    /**
     * Empties the map table of its entries.
     */
    removeAllObjects<KeyType, ObjectType>(): void;
    /**
     * Returns a dictionary representation of the map table.
     */
    dictionaryRepresentation<KeyType, ObjectType>(): ;
    /**
     * Returns a map table, initialized with the given functions.
     */
    constructor<KeyType, ObjectType>();
}