import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object representing a static ordered collection, for use instead of an 
 constant in cases that require reference semantics.
 */
export class NSArray extends ObjectiveC.NSObject{
    /**
     * The number of objects in the array.
     */
    count: Swift.Int
    /**
     * Returns the object located at the specified index.
     * @paramLabel at
     */
    object(at: Swift.Int): any;
    /**
     * Create an instance initialized with 
.
     */
    constructor();
    /**
     * Create an instance initialized with 
.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Create an instance initialized with 
.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a new array that is a copy of the receiving array with a given object added to the end.
     * @paramLabel _
     */
    adding(param1: any): any[];
    /**
     * Returns a new array that is a copy of the receiving array with the objects contained in another array added to the end.
     * @paramLabel from
     */
    addingObjects(from: any[]): any[];
    /**
     * Constructs and returns an 
 object that is the result of interposing a given separator between the elements of the array.
     * @paramLabel by
     */
    componentsJoined(by: Swift.String): Swift.String;
    /**
     * Returns a Boolean value that indicates whether a given object is present in the array.
     * @paramLabel _
     */
    contains(param1: any): Swift.Bool;
    /**
     * A string that represents the contents of the array, formatted as a property list.
     */
    description: Swift.String
    /**
     * Returns a string that represents the contents of the array, formatted as a property list.
     * @paramLabel withLocale
     */
    description(withLocale: any): Swift.String;
    /**
     * Returns a string that represents the contents of the array, formatted as a property list.
     * @paramLabel withLocale
     * @paramLabel indent
     */
    description(withLocale: any, indent: Swift.Int): Swift.String;
    /**
     * Returns the first object contained in the receiving array that’s equal to an object in another given array.
     * @paramLabel with
     */
    firstObjectCommon(_with: any[]): any;
    /**
     * Returns the index, within a specified range, of an object compared with elements in the array using a given 
 block.
     * @paramLabel of
     */
    index(of: any): Swift.Int;
    /**
     * Returns the index, within a specified range, of an object compared with elements in the array using a given 
 block.
     * @paramLabel of
     * @paramLabel in
     */
    index(of: any, _in: Foundation._NSRange): Swift.Int;
    /**
     * Returns the lowest index within a specified range whose corresponding array value is equal to a given object .
     * @paramLabel to
     */
    indexOfObjectIdentical(to: any): Swift.Int;
    /**
     * Returns the lowest index within a specified range whose corresponding array value is equal to a given object .
     * @paramLabel to
     * @paramLabel in
     */
    indexOfObjectIdentical(to: any, _in: Foundation._NSRange): Swift.Int;
    /**
     * Compares the receiving array to another array.
     * @paramLabel to
     */
    isEqual(to: any[]): Swift.Bool;
    /**
     * The first object in the array.
     */
    firstObject: any
    /**
     * The last object in the array.
     */
    lastObject: any
    /**
     * Returns an enumerator object that lets you access each object in the array.
     */
    objectEnumerator(): Foundation.NSEnumerator;
    /**
     * Returns an enumerator object that lets you access each object in the array, in reverse order.
     */
    reverseObjectEnumerator(): Foundation.NSEnumerator;
    /**
     * Analyzes the array and returns a “hint” that speeds the sorting of the array when the hint is supplied to 
.
     */
    sortedArrayHint: Foundation.Data
    /**
     * Returns an array that lists the receiving array’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel _
     * @paramLabel context
     */
    sortedArray(param1: (param0: [any, any, Swift.UnsafeMutableRawPointer])=> Swift.Int, context: Swift.UnsafeMutableRawPointer): any[];
    /**
     * Returns an array that lists the receiving array’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel _
     * @paramLabel context
     * @paramLabel hint
     */
    sortedArray(param1: (param0: [any, any, Swift.UnsafeMutableRawPointer])=> Swift.Int, context: Swift.UnsafeMutableRawPointer, hint: Foundation.Data): any[];
    /**
     * Returns an array that lists the receiving array’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel using
     */
    sortedArray(using: ObjectiveC.Selector): any[];
    /**
     * Returns a new array containing the receiving array’s elements that fall within the limits specified by a given range.
     * @paramLabel with
     */
    subarray(_with: Foundation._NSRange): any[];
    /**
     * Writes the contents of the array to the location specified by a given URL.
     * @paramLabel to
     */
    write(to: Foundation.URL): void;
    /**
     * Returns an array containing the objects in the array at the indexes specified by a given index set.
     * @paramLabel at
     */
    objects(at: Foundation.IndexSet): any[];
    /**
     * Executes a given block using the objects in the array at the specified indexes.
     * @paramLabel _
     */
    enumerateObjects(param1: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using the objects in the array at the specified indexes.
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects(options: Foundation.NSEnumerationOptions, using: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using the objects in the array at the specified indexes.
     * @paramLabel at
     * @paramLabel options
     * @paramLabel using
     */
    enumerateObjects(at: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, using: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the index, from a given set of indexes, of the first object in the array that passes a test in a given block for a given set of enumeration options.
     * @paramLabel passingTest
     */
    indexOfObject(passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index, from a given set of indexes, of the first object in the array that passes a test in a given block for a given set of enumeration options.
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexOfObject(options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index, from a given set of indexes, of the first object in the array that passes a test in a given block for a given set of enumeration options.
     * @paramLabel at
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexOfObject(at: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the indexes, from a given set of indexes, of objects in the array that pass a test in a given block for a given set of enumeration options.
     * @paramLabel passingTest
     */
    indexesOfObjects(passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns the indexes, from a given set of indexes, of objects in the array that pass a test in a given block for a given set of enumeration options.
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexesOfObjects(options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns the indexes, from a given set of indexes, of objects in the array that pass a test in a given block for a given set of enumeration options.
     * @paramLabel at
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexesOfObjects(at: Foundation.IndexSet, options: Foundation.NSEnumerationOptions, passingTest: (param0: [any, Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns an array that lists the receiving array’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel comparator
     */
    sortedArray(comparator: (param0: [any, any])=> Foundation.ComparisonResult): any[];
    /**
     * Returns an array that lists the receiving array’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel options
     * @paramLabel usingComparator
     */
    sortedArray(options: Foundation.NSSortOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): any[];
    /**
     * Returns the index, within a specified range, of an object compared with elements in the array using a given 
 block.
     * @paramLabel of
     * @paramLabel inSortedRange
     * @paramLabel options
     * @paramLabel usingComparator
     */
    index(of: any, inSortedRange: Foundation._NSRange, options: Foundation.NSBinarySearchingOptions, usingComparator: (param0: [any, any])=> Foundation.ComparisonResult): Swift.Int;
    /**
     * Create an instance initialized with 
.
     * @paramLabel object
     */
    constructor(object: any);
    /**
     * Create an instance initialized with 
.
     * @paramLabel objects
     * @paramLabel count
     */
    constructor(objects: Swift.UnsafePointer<AnyObject>, count: Swift.Int);
    /**
     * Create an instance initialized with 
.
     * @paramLabel array
     */
    constructor(array: any[]);
    /**
     * Create an instance initialized with 
.
     * @paramLabel array
     * @paramLabel copyItems
     */
    constructor(array: any[], copyItems: Swift.Bool);
    /**
     * Create an instance initialized with 
.
     * @paramLabel contentsOf
     * @paramLabel error
     */
    constructor(contentsOf: Foundation.URL, error: void);
    /**
     * @paramLabel from
     * @paramLabel with
     * @paramLabel usingEquivalenceTest
     */
    difference(from: any[], _with: Foundation.NSOrderedCollectionDifferenceCalculationOptions, usingEquivalenceTest: (param0: [any, any])=> Swift.Bool): Swift.CollectionDifference<any>;
    /**
     * @paramLabel from
     * @paramLabel with
     */
    difference(from: any[], _with: Foundation.NSOrderedCollectionDifferenceCalculationOptions): Swift.CollectionDifference<any>;
    /**
     * @paramLabel from
     */
    difference(from: any[]): Swift.CollectionDifference<any>;
    /**
     * @paramLabel _
     */
    applying(param1: Swift.CollectionDifference<any>): any[];
    /**
     * Create an instance initialized with 
.
     * @paramLabel contentsOfFile
     */
    constructor(contentsOfFile: Swift.String);
    /**
     * Create an instance initialized with 
.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Writes the contents of the array to the location specified by a given URL.
     * @paramLabel toFile
     * @paramLabel atomically
     */
    write(toFile: Swift.String, atomically: Swift.Bool): Swift.Bool;
    /**
     * Writes the contents of the array to the location specified by a given URL.
     * @paramLabel to
     * @paramLabel atomically
     */
    write(to: Foundation.URL, atomically: Swift.Bool): Swift.Bool;
    /**
     * Returns an array containing all the pathname elements in the receiving array that have filename extensions from a given array.
     * @paramLabel _
     */
    pathsMatchingExtensions(param1: Swift.String[]): Swift.String[];
    /**
     * Returns an array containing the results of invoking 
 using 
 on each of the array's objects.
     * @paramLabel forKey
     */
    value(forKey: Swift.String): any;
    /**
     * Invokes 
 on each of the array's items using the specified 
 and 
.
     * @paramLabel _
     * @paramLabel forKey
     */
    setValue(param1: any, forKey: Swift.String): void;
    /**
     * Registers an observer to receive key value observer notifications for the specified key-path relative to the objects at the indexes. 
     * @paramLabel _
     * @paramLabel toObjectsAt
     * @paramLabel forKeyPath
     * @paramLabel options
     * @paramLabel context
     */
    addObserver(param1: ObjectiveC.NSObject, toObjectsAt: Foundation.IndexSet, forKeyPath: Swift.String, options: Foundation.NSKeyValueObservingOptions, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes 
 from all key value observer notifications associated with the specified 
 relative to the array’s objects at 
.
     * @paramLabel _
     * @paramLabel fromObjectsAt
     * @paramLabel forKeyPath
     * @paramLabel context
     */
    removeObserver(param1: ObjectiveC.NSObject, fromObjectsAt: Foundation.IndexSet, forKeyPath: Swift.String, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes 
 from all key value observer notifications associated with the specified 
 relative to the array’s objects at 
.
     * @paramLabel _
     * @paramLabel fromObjectsAt
     * @paramLabel forKeyPath
     */
    removeObserver(param1: ObjectiveC.NSObject, fromObjectsAt: Foundation.IndexSet, forKeyPath: Swift.String): void;
    /**
     * Registers an observer to receive key value observer notifications for the specified key-path relative to the objects at the indexes. 
     * @paramLabel _
     * @paramLabel forKeyPath
     * @paramLabel options
     * @paramLabel context
     */
    addObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String, options: Foundation.NSKeyValueObservingOptions, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes 
 from all key value observer notifications associated with the specified 
 relative to the array’s objects at 
.
     * @paramLabel _
     * @paramLabel forKeyPath
     * @paramLabel context
     */
    removeObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String, context: Swift.UnsafeMutableRawPointer): void;
    /**
     * Removes 
 from all key value observer notifications associated with the specified 
 relative to the array’s objects at 
.
     * @paramLabel _
     * @paramLabel forKeyPath
     */
    removeObserver(param1: ObjectiveC.NSObject, forKeyPath: Swift.String): void;
    /**
     * Returns an array that lists the receiving array’s elements in ascending order, as determined by the comparison method specified by a given 
 block.
     * @paramLabel using
     */
    sortedArray(using: Foundation.NSSortDescriptor[]): any[];
    /**
     * Evaluates a given predicate against each object in the receiving array and returns a new array containing the objects for which the predicate returns true.
     * @paramLabel using
     */
    filtered(using: Foundation.NSPredicate): any[];
    /**
     * Create an instance initialized with 
.
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: any[]);
    /**
     * Return an 
 over the elements of this 
.
     */
    makeIterator(): Foundation.NSFastEnumerationIterator;
    underestimatedCount: Swift.Int
    /**
     * Create an instance initialized with 
.
     * @paramLabel objects
     */
    constructor(objects: any[]);
    /**
     * Create an instance initialized with 
.
     * @paramLabel array
     */
    constructor(array: Foundation.NSArray);
    customMirror: Swift.Mirror
}