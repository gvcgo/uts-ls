import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object representing a dynamic ordered collection, for use instead of an 
 variable in cases that require reference semantics.
 */
export class NSMutableArray extends Foundation.NSArray{
    /**
     * Inserts a given object at the end of the array.
     * @paramLabel _
     */
    add(param1: any): void;
    /**
     * Inserts the objects in the provided array into the receiving array at the specified indexes.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: any, at: Swift.Int): void;
    /**
     * Removes the object with the highest-valued index in the array 
     */
    removeLastObject(): void;
    /**
     * Removes all occurrences of 
 within the specified range in the array.
     * @paramLabel at
     */
    removeObject(at: Swift.Int): void;
    /**
     * Replaces the object at 
 with 
.
     * @paramLabel at
     * @paramLabel with
     */
    replaceObject(at: Swift.Int, _with: any): void;
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     */
    constructor();
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel capacity
     */
    constructor(capacity: Swift.Int);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel array
     * @paramLabel copyItems
     */
    constructor(array: any[], copyItems: Swift.Bool);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel contentsOf
     * @paramLabel error
     */
    constructor(contentsOf: Foundation.URL, error: void);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Returns an array, initialized with enough memory to initially hold a given number of objects.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Adds the objects contained in another given array to the end of the receiving array’s content.
     * @paramLabel from
     */
    addObjects(from: any[]): void;
    /**
     * Exchanges the objects in the array at given indexes.
     * @paramLabel at
     * @paramLabel withObjectAt
     */
    exchangeObject(at: Swift.Int, withObjectAt: Swift.Int): void;
    /**
     * Empties the array of all its elements.
     */
    removeAllObjects(): void;
    /**
     * Removes all occurrences within a specified range in the array of a given object. 
     * @paramLabel _
     * @paramLabel in
     */
    remove(param1: any, _in: Foundation._NSRange): void;
    /**
     * Removes all occurrences within a specified range in the array of a given object. 
     * @paramLabel _
     */
    remove(param1: any): void;
    /**
     * Removes all occurrences of 
 within the specified range in the array.
     * @paramLabel identicalTo
     * @paramLabel in
     */
    removeObject(identicalTo: any, _in: Foundation._NSRange): void;
    /**
     * Removes all occurrences of 
 within the specified range in the array.
     * @paramLabel identicalTo
     */
    removeObject(identicalTo: any): void;
    /**
     * Removes from the array each of the objects within a given range.
     * @paramLabel in
     */
    removeObjects(_in: any[]): void;
    /**
     * Removes from the array each of the objects within a given range.
     * @paramLabel in
     */
    removeObjects(_in: Foundation._NSRange): void;
    /**
     * Replaces the objects in the receiving array specified by a given range with all of the objects from a given array.
     * @paramLabel in
     * @paramLabel withObjectsFrom
     * @paramLabel range
     */
    replaceObjects(_in: Foundation._NSRange, withObjectsFrom: any[], range: Foundation._NSRange): void;
    /**
     * Replaces the objects in the receiving array specified by a given range with all of the objects from a given array.
     * @paramLabel in
     * @paramLabel withObjectsFrom
     */
    replaceObjects(_in: Foundation._NSRange, withObjectsFrom: any[]): void;
    /**
     * Sets the receiving array’s elements to those in another given array.
     * @paramLabel _
     */
    setArray(param1: any[]): void;
    /**
     * Sorts the receiver in ascending order, as determined by the comparison method specified by a given selector.
     * @paramLabel _
     * @paramLabel context
     */
    sort(param1: (param0: [any, any, Swift.UnsafeMutableRawPointer])=> Swift.Int, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Sorts the receiver in ascending order, as determined by the comparison method specified by a given selector.
     * @paramLabel using
     */
    sort(using: ObjectiveC.Selector): void;
    /**
     * Inserts the objects in the provided array into the receiving array at the specified indexes.
     * @paramLabel _
     * @paramLabel at
     */
    insert(param1: any[], at: Foundation.IndexSet): void;
    /**
     * Removes from the array each of the objects within a given range.
     * @paramLabel at
     */
    removeObjects(at: Foundation.IndexSet): void;
    /**
     * Replaces the objects in the receiving array specified by a given range with all of the objects from a given array.
     * @paramLabel at
     * @paramLabel with
     */
    replaceObjects(at: Foundation.IndexSet, _with: any[]): void;
    /**
     * Sorts the receiver in ascending order, as determined by the comparison method specified by a given selector.
     * @paramLabel comparator
     */
    sort(comparator: (param0: [any, any])=> Foundation.ComparisonResult): void;
    /**
     * Sorts the receiver in ascending order, as determined by the comparison method specified by a given selector.
     * @paramLabel options
     * @paramLabel usingComparator
     */
    sort(options: Foundation.NSSortOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): void;
    /**
     * @paramLabel _
     */
    apply(param1: Swift.CollectionDifference<any>): void;
    /**
     * Sorts the receiver in ascending order, as determined by the comparison method specified by a given selector.
     * @paramLabel using
     */
    sort(using: Foundation.NSSortDescriptor[]): void;
    /**
     * Evaluates a given predicate against the array’s content and leaves only objects that match.
     * @paramLabel using
     */
    filter(using: Foundation.NSPredicate): void;
}