import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A dynamic, ordered collection of unique objects.
 */
export class NSMutableOrderedSet extends Foundation.NSOrderedSet{
    /**
     * Inserts the objects in the array at the specified indexes.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: any, at: Swift.Int): void;
    /**
     * Removes a the object at the specified index from the mutable ordered set.
     * @paramLabel at
     */
    removeObject(at: Swift.Int): void;
    /**
     * Replaces the object at the specified index with the new object.
     * @paramLabel at
     * @paramLabel with
     */
    replaceObject(at: Swift.Int, _with: any): void;
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a newly allocated mutable ordered set.
     */
    constructor();
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel orderedSet
     */
    constructor(orderedSet: Foundation.NSOrderedSet);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel orderedSet
     * @paramLabel copyItems
     */
    constructor(orderedSet: Foundation.NSOrderedSet, copyItems: Swift.Bool);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel orderedSet
     * @paramLabel range
     * @paramLabel copyItems
     */
    constructor(orderedSet: Foundation.NSOrderedSet, range: Foundation._NSRange, copyItems: Swift.Bool);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel array
     * @paramLabel copyItems
     */
    constructor(array: any[], copyItems: Swift.Bool);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel array
     * @paramLabel range
     * @paramLabel copyItems
     */
    constructor(array: any[], range: Foundation._NSRange, copyItems: Swift.Bool);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel set
     */
    constructor(set: Swift.Set<Swift.AnyHashable>);
    /**
     * Initializes a newly allocated mutable ordered set.
     * @paramLabel set
     * @paramLabel copyItems
     */
    constructor(set: Swift.Set<Swift.AnyHashable>, copyItems: Swift.Bool);
    /**
     * Appends the given number of objects from a given C array to the end of the mutable ordered set.
     * @paramLabel _
     */
    add(param1: any): void;
    /**
     * Appends the given number of objects from a given C array to the end of the mutable ordered set.
     * @paramLabel _
     * @paramLabel count
     */
    add(param1: Swift.UnsafePointer<AnyObject>, count: Swift.Int): void;
    /**
     * Appends to the end of the mutable ordered set each object contained in a given array that is not already a member.
     * @paramLabel from
     */
    addObjects(from: any[]): void;
    /**
     * Exchanges the object at the specified index with the object at the other index.
     * @paramLabel at
     * @paramLabel withObjectAt
     */
    exchangeObject(at: Swift.Int, withObjectAt: Swift.Int): void;
    /**
     * Moves the objects at the specified indexes to the new location.
     * @paramLabel at
     * @paramLabel to
     */
    moveObjects(at: Foundation.IndexSet, to: Swift.Int): void;
    /**
     * Inserts the objects in the array at the specified indexes.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: any[], at: Foundation.IndexSet): void;
    /**
     * Appends or replaces the object at the specified index.
     * @paramLabel _
     * @paramLabel at
     */
    setObject(param1: any, at: Swift.Int): void;
    /**
     * Replaces the objects in the receiving mutable ordered set at the range with the specified number of objects from a given C array.
     * @paramLabel in
     * @paramLabel with
     * @paramLabel count
     */
    replaceObjects(_in: Foundation._NSRange, _with: Swift.UnsafePointer<AnyObject>, count: Swift.Int): void;
    /**
     * Replaces the objects in the receiving mutable ordered set at the range with the specified number of objects from a given C array.
     * @paramLabel at
     * @paramLabel with
     */
    replaceObjects(at: Foundation.IndexSet, _with: any[]): void;
    /**
     * Removes from the mutable ordered set each of the objects within a given range.
     * @paramLabel in
     */
    removeObjects(_in: Foundation._NSRange): void;
    /**
     * Removes from the mutable ordered set each of the objects within a given range.
     * @paramLabel at
     */
    removeObjects(at: Foundation.IndexSet): void;
    /**
     * Removes all the objects from the mutable ordered set.
     */
    removeAllObjects(): void;
    /**
     * Removes a given object from the mutable ordered set.
     * @paramLabel _
     */
    remove(param1: any): void;
    /**
     * Removes from the mutable ordered set each of the objects within a given range.
     * @paramLabel in
     */
    removeObjects(_in: any[]): void;
    /**
     * Removes from the receiving ordered set each object that isn’t a member of another ordered set.
     * @paramLabel _
     */
    intersect(param1: Foundation.NSOrderedSet): void;
    /**
     * Removes each object in another given ordered set from the receiving mutable ordered set, if present.
     * @paramLabel _
     */
    minus(param1: Foundation.NSOrderedSet): void;
    /**
     * Adds each object in another given ordered set to the receiving mutable ordered set, if not present.
     * @paramLabel _
     */
    union(param1: Foundation.NSOrderedSet): void;
    /**
     * Removes from the receiving ordered set each object that isn’t a member of another set.
     * @paramLabel _
     */
    intersectSet(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Removes each object in another given set from the receiving mutable ordered set, if present.
     * @paramLabel _
     */
    minusSet(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Adds each object in another given set to the receiving mutable ordered set, if not present.
     * @paramLabel _
     */
    unionSet(param1: Swift.Set<Swift.AnyHashable>): void;
    /**
     * Sorts the mutable ordered set using the specified options and the comparison method specified by a given comparator block.
     * @paramLabel comparator
     */
    sort(comparator: (param0: [any, any])=> Foundation.ComparisonResult): void;
    /**
     * Sorts the mutable ordered set using the specified options and the comparison method specified by a given comparator block.
     * @paramLabel options
     * @paramLabel usingComparator
     */
    sort(options: Foundation.NSSortOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): void;
    /**
     * Sorts the specified range of the mutable ordered set using the specified options and the comparison method specified by a given comparator block.
     * @paramLabel _
     * @paramLabel options
     * @paramLabel usingComparator
     */
    sortRange(param1: Foundation._NSRange, options: Foundation.NSSortOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): void;
    /**
     * @paramLabel _
     */
    apply(param1: Swift.CollectionDifference<any>): void;
    /**
     * Sorts the mutable ordered set using the specified options and the comparison method specified by a given comparator block.
     * @paramLabel using
     */
    sort(using: Foundation.NSSortDescriptor[]): void;
    /**
     * Evaluates a given predicate against the mutable ordered set’s content and leaves only objects that match.
     * @paramLabel using
     */
    filter(using: Foundation.NSPredicate): void;
}