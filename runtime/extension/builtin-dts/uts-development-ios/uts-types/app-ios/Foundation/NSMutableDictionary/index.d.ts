import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a dynamic collection of key-value pairs, for use instead of a 
 variable in cases that require reference semantics.
 */
export class NSMutableDictionary extends Foundation.NSDictionary{
    /**
     * Removes a given key and its associated value from the dictionary.
     * @paramLabel forKey
     */
    removeObject(forKey: any): void;
    /**
     * Adds a given key-value pair to the dictionary.
     * @paramLabel _
     * @paramLabel forKey
     */
    setObject(param1: any, forKey: Foundation.NSCopying): void;
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     */
    constructor();
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel objects
     * @paramLabel forKeys
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, forKeys: Swift.UnsafePointer<Foundation.NSCopying>, count: Swift.Int);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel object
     * @paramLabel forKey
     */
    constructor(object: any, forKey: Foundation.NSCopying);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel dictionary
     * @paramLabel copyItems
     */
    constructor(dictionary: , copyItems: Swift.Bool);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel objects
     * @paramLabel forKeys
     */
    constructor(objects: any[], forKeys: Foundation.NSCopying[]);
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel contentsOf
     * @paramLabel error
     */
    constructor(contentsOf: Foundation.URL, error: void);
    /**
     * Adds to the receiving dictionary the entries from another dictionary.
     * @paramLabel from
     */
    addEntries(from: ): void;
    /**
     * Empties the dictionary of its entries.
     */
    removeAllObjects(): void;
    /**
     * Removes from the dictionary entries specified by elements in a given array.
     * @paramLabel forKeys
     */
    removeObjects(forKeys: any[]): void;
    /**
     * Sets the contents of the receiving dictionary to entries in a given dictionary.
     * @paramLabel _
     */
    setDictionary(param1: ): void;
    /**
     * Creates a mutable dictionary which is optimized for dealing with a known set of keys.
     * @paramLabel sharedKeySet
     */
    constructor(sharedKeySet: any);
    /**
     * Adds a given key-value pair to the dictionary.
     * @paramLabel _
     * @paramLabel forKey
     */
    setValue(param1: any, forKey: Swift.String): void;
}