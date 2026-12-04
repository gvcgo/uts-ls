import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A static, ordered collection of unique objects.
 */
export class NSOrderedSet extends ObjectiveC.NSObject{
    /**
     * The number of members in the set.
     */
    count: Swift.Int
    /**
     * Returns the object at the specified index of the set.
     * @paramLabel at
     */
    object(at: Swift.Int): any;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel of
     */
    index(of: any): Swift.Int;
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     */
    constructor();
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns the objects in the ordered set at the specified indexes.
     * @paramLabel at
     */
    objects(at: Foundation.IndexSet): any[];
    /**
     * The first object in the ordered set.
     */
    firstObject: any
    /**
     * The last object in the ordered set.
     */
    lastObject: any
    /**
     * Compares the receiving ordered set to another ordered set.
     * @paramLabel to
     */
    isEqual(to: Foundation.NSOrderedSet): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether a given object is present in the ordered set.
     * @paramLabel _
     */
    contains(param1: any): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether at least one object in the receiving ordered set is also present in another given ordered set.
     * @paramLabel _
     */
    intersects(param1: Foundation.NSOrderedSet): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether at least one object in the receiving ordered set is also present in another given set.
     * @paramLabel _
     */
    intersectsSet(param1: Swift.Set<Swift.AnyHashable>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether every object in the receiving ordered set is also present in another given set.
     * @paramLabel of
     */
    isSubset(of: Foundation.NSOrderedSet): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether every object in the receiving ordered set is also present in another given set.
     * @paramLabel of
     */
    isSubset(of: Swift.Set<Swift.AnyHashable>): Swift.Bool;
    /**
     * Returns an enumerator object that lets you access each object in the ordered set.
     */
    objectEnumerator(): Foundation.NSEnumerator;
    /**
     * Returns an enumerator object that lets you access each object in the ordered set.
     */
    reverseObjectEnumerator(): Foundation.NSEnumerator;
    /**
     * An ordered set in the reverse order.
     */
    reversed: Foundation.NSOrderedSet
    /**
     * A representation of the ordered set as an array.
     */
    array: any[]
    /**
     * A representation of the set containing the contents of the ordered set.
     */
    set: Swift.Set<Swift.AnyHashable>
    /**
     * Executes a given block using each object in the set, using the specified enumeration options.
     * @paramLabel _
     */
    enumerateObjects(param1: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each object in the set, using the specified enumeration options.
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects(options: Foundation.NSEnumerationOptions, using: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each object in the set, using the specified enumeration options.
     * @paramLabel at
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects(at: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, using: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel ofObjectPassingTest
     */
    index(ofObjectPassingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel _
     * @paramLabel ofObjectPassingTest
     */
    index(param1: Foundation.NSEnumerationOptions, ofObjectPassingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel ofObjectAt
     * @paramLabel options
     * @paramLabel passingTest
     */
    index(ofObjectAt: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel ofObjectsPassingTest
     */
    indexes(ofObjectsPassingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel options
     * @paramLabel ofObjectsPassingTest
     */
    indexes(options: Foundation.NSEnumerationOptions, ofObjectsPassingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel ofObjectsAt
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexes(ofObjectsAt: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns the index of an object in the ordered set that passes a test in a given block for a given set of enumeration options.
     * @paramLabel of
     * @paramLabel inSortedRange
     * @paramLabel options
     * @paramLabel usingComparator
     */
    index(of: any, inSortedRange: Foundation._NSRange, options: Foundation.NSBinarySearchingOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): Swift.Int;
    /**
     * Returns an array that lists the receiving ordered set’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel comparator
     */
    sortedArray(comparator: (param0: [any, any])=> Foundation.ComparisonResult): any[];
    /**
     * Returns an array that lists the receiving ordered set’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel options
     * @paramLabel usingComparator
     */
    sortedArray(options: Foundation.NSSortOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): any[];
    /**
     * A string that represents the contents of the ordered set, formatted as a property list.
     */
    description: Swift.String
    /**
     * Returns a string that represents the contents of the ordered set, formatted as a property list.
     * @paramLabel withLocale
     */
    description(withLocale: any): Swift.String;
    /**
     * Returns a string that represents the contents of the ordered set, formatted as a property list.
     * @paramLabel withLocale
     * @paramLabel indent
     */
    description(withLocale: any, indent: Swift.Int): Swift.String;
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel orderedSet
     */
    constructor(orderedSet: Foundation.NSOrderedSet);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel orderedSet
     * @paramLabel copyItems
     */
    constructor(orderedSet: Foundation.NSOrderedSet, copyItems: Swift.Bool);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel orderedSet
     * @paramLabel range
     * @paramLabel copyItems
     */
    constructor(orderedSet: Foundation.NSOrderedSet, range: Foundation._NSRange, copyItems: Swift.Bool);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel array
     * @paramLabel copyItems
     */
    constructor(array: any[], copyItems: Swift.Bool);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel array
     * @paramLabel range
     * @paramLabel copyItems
     */
    constructor(array: any[], range: Foundation._NSRange, copyItems: Swift.Bool);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel set
     */
    constructor(set: Swift.Set<Swift.AnyHashable>);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel set
     * @paramLabel copyItems
     */
    constructor(set: Swift.Set<Swift.AnyHashable>, copyItems: Swift.Bool);
    /**
     * @paramLabel from
     * @paramLabel with
     * @paramLabel usingEquivalenceTest
     */
    difference(from: Foundation.NSOrderedSet, _with: Foundation.NSOrderedCollectionDifferenceCalculationOptions, usingEquivalenceTest: (param0: [any, any])=> Swift.Bool): Swift.CollectionDifference<any>;
    /**
     * @paramLabel from
     * @paramLabel with
     */
    difference(from: Foundation.NSOrderedSet, _with: Foundation.NSOrderedCollectionDifferenceCalculationOptions): Swift.CollectionDifference<any>;
    /**
     * @paramLabel from
     */
    difference(from: Foundation.NSOrderedSet): Swift.CollectionDifference<any>;
    /**
     * @paramLabel _
     */
    applying(param1: Swift.CollectionDifference<any>): Foundation.NSOrderedSet;
    /**
     * Returns an ordered set containing the results of invoking 
 using key on each of the ordered set’s objects.
     * @paramLabel forKey
     */
    value(forKey: Swift.String): any;
    /**
     * Invokes 
 on each of the receiver's members using the specified value and key
     * @paramLabel _
     * @paramLabel forKey
     */
    setValue(param1: any, forKey: Swift.String): void;
    /**
     * Raises an exception.
     * @paramLabel _
     * @paramLabel forKeyPath
     * @paramLabel options
     * @paramLabel context
     */
    addObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String, options: Foundation.NSKeyValueObservingOptions, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Raises an exception.
     * @paramLabel _
     * @paramLabel forKeyPath
     * @paramLabel context
     */
    removeObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Raises an exception.
     * @paramLabel _
     * @paramLabel forKeyPath
     */
    removeObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String): void;
    /**
     * Returns an array that lists the receiving ordered set’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel using
     */
    sortedArray(using: Foundation.NSSortDescriptor[]): any[];
    /**
     * Evaluates a given predicate against each object in the receiving ordered set and returns a new ordered set containing the objects for which the predicate returns true.
     * @paramLabel using
     */
    filtered(using: Foundation.NSPredicate): Foundation.NSOrderedSet;
    /**
     * Return an 
 over the elements of this 
.
     */
    makeIterator(): Foundation.NSFastEnumerationIterator;
    underestimatedCount: Swift.Int
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel objects
     */
    constructor(objects: any[]);
    /**
     * Creates and returns a set containing a specified number of objects from a given C array of objects.
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: any[]);
}