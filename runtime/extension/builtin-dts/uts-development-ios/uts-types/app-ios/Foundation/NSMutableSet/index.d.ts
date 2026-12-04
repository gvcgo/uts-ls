import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a dynamic, unordered, uniquing collection, for use instead of a 
 variable in cases that require reference semantics.
 */
export class NSMutableSet extends Foundation.NSSet{
    /**
     * Adds a given object to the set, if it is not already a member.
     * @paramLabel _
     */
    add(param1: any): void;
    /**
     * Removes a given object from the set.
     * @paramLabel _
     */
    remove(param1: any): void;
    /**
     * Initializes a newly allocated set.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a newly allocated set.
     */
    constructor();
    /**
     * Initializes a newly allocated set.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Initializes a newly allocated set.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Initializes a newly allocated set.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Initializes a newly allocated set.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Initializes a newly allocated set.
     * @paramLabel set
     */
    constructor(set: Swift.Set<Swift.AnyHashable>);
    /**
     * Initializes a newly allocated set.
     * @paramLabel set
     * @paramLabel copyItems
     */
    constructor(set: Swift.Set<Swift.AnyHashable>, copyItems: Swift.Bool);
    /**
     * Initializes a newly allocated set.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Adds to the set each object contained in a given array that is not already a member.
     * @paramLabel from
     */
    addObjects(from: any[]): void;
    /**
     * Removes from the receiving set each object that isn’t a member of another given set.
     * @paramLabel _
     */
    intersect(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Removes each object in another given set from the receiving set, if present.
     * @paramLabel _
     */
    minus(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Empties the set of all of its members.
     */
    removeAllObjects(): void;
    /**
     * Adds each object in another given set to the receiving set, if not present.
     * @paramLabel _
     */
    union(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Empties the receiving set, then adds each object contained in another given set.
     * @paramLabel _
     */
    setSet(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Evaluates a given predicate against the set’s content and removes from the set those objects for which the predicate returns false.
     * @paramLabel using
     */
    filter(using: Foundation.NSPredicate): void;
}