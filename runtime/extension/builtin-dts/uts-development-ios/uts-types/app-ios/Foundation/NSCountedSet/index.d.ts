import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A mutable, unordered collection of distinct objects that may appear more than once in the collection.
 */
export class NSCountedSet extends Foundation.NSMutableSet{
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel set
     */
    constructor(set: Swift.Set<Swift.AnyHashable>);
    /**
     * Returns the count associated with a given object in the set.
     * @paramLabel for
     */
    count(_for: any): Swift.Int;
    /**
     * Returns an enumerator object that lets you access each object in the set once, independent of its count.
     */
    objectEnumerator(): Foundation.NSEnumerator;
    /**
     * Adds a given object to the set.
     * @paramLabel _
     */
    add(param1: any): void;
    /**
     * Removes a given object from the set.
     * @paramLabel _
     */
    remove(param1: any): void;
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     */
    constructor();
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Returns a counted set object initialized with enough memory to hold a given number of objects.
     * @paramLabel set
     * @paramLabel copyItems
     */
    constructor(set: Swift.Set<Swift.AnyHashable>, copyItems: Swift.Bool);
}