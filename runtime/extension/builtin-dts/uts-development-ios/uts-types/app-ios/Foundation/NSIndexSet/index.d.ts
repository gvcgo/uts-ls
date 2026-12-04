import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing an immutable collection of unique integer values that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSIndexSet extends ObjectiveC.NSObject{
    /**
     * Initializes an allocated 
 object with an index set.
     * @paramLabel indexesIn
     */
    constructor(indexesIn: Foundation._NSRange);
    /**
     * Initializes an allocated 
 object with an index set.
     * @paramLabel indexSet
     */
    constructor(indexSet: Foundation.IndexSet);
    /**
     * Initializes an allocated 
 object with an index set.
     * @paramLabel index
     */
    constructor(index: Swift.Int);
    /**
     * Indicates whether the indexes in the receiving index set are the same indexes contained in another index set.
     * @paramLabel to
     */
    isEqual(to: Foundation.IndexSet): Swift.Bool;
    /**
     * The number of indexes in the index set.
     */
    count: Swift.Int
    /**
     * The first index in the index set.
     */
    firstIndex: Swift.Int
    /**
     * The last index in the index set.
     */
    lastIndex: Swift.Int
    /**
     * Returns either the closest index in the index set that is greater than a specific index or the not-found indicator.
     * @paramLabel _
     */
    indexGreaterThanIndex(param1: Swift.Int): Swift.Int;
    /**
     * Returns either the closest index in the index set that is less than a specific index or the not-found indicator.
     * @paramLabel _
     */
    indexLessThanIndex(param1: Swift.Int): Swift.Int;
    /**
     * Returns either the closest index in the index set that is greater than or equal to a specific index or the not-found indicator.
     * @paramLabel to
     */
    indexGreaterThanOrEqual(to: Swift.Int): Swift.Int;
    /**
     * Returns either the closest index in the index set that is less than or equal to a specific index or the not-found indicator.
     * @paramLabel to
     */
    indexLessThanOrEqual(to: Swift.Int): Swift.Int;
    /**
     * The index set fills an index buffer with the indexes contained both in the index set and in an index range, returning the number of indexes copied.
     * @paramLabel _
     * @paramLabel maxCount
     * @paramLabel inIndexRange
     */
    getIndexes(param1: Swift.UnsafeMutablePointer<Swift.Int>, maxCount: Swift.Int, inIndexRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Swift.Int;
    /**
     * Returns the number of indexes in the index set that are members of a given range.
     * @paramLabel in
     */
    countOfIndexes(_in: Foundation._NSRange): Swift.Int;
    /**
     * Indicates whether the index set contains the indexes represented by an index range.
     * @paramLabel _
     */
    contains(param1: Swift.Int): Swift.Bool;
    /**
     * Indicates whether the index set contains the indexes represented by an index range.
     * @paramLabel in
     */
    contains(_in: Foundation._NSRange): Swift.Bool;
    /**
     * Indicates whether the index set contains the indexes represented by an index range.
     * @paramLabel _
     */
    contains(param1: Foundation.IndexSet): Swift.Bool;
    /**
     * Indicates whether the index set contains any of the indexes in a range.
     * @paramLabel in
     */
    intersects(_in: Foundation._NSRange): Swift.Bool;
    /**
     * Executes a given Block using the indexes in the specified range, using the specified enumeration options. 
     * @paramLabel _
     */
    enumerate(param1: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given Block using the indexes in the specified range, using the specified enumeration options. 
     * @paramLabel options
     * @paramLabel using
     */
    enumerate(options: Foundation.NSEnumerationOptions, using: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given Block using the indexes in the specified range, using the specified enumeration options. 
     * @paramLabel in
     * @paramLabel options
     * @paramLabel using
     */
    enumerate(_in: Foundation._NSRange, options: Foundation.NSEnumerationOptions, using: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the index of the first object in the specified range that passes the predicate Block test.
     * @paramLabel passingTest
     */
    index(passingTest: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index of the first object in the specified range that passes the predicate Block test.
     * @paramLabel options
     * @paramLabel passingTest
     */
    index(options: Foundation.NSEnumerationOptions, passingTest: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns the index of the first object in the specified range that passes the predicate Block test.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel passingTest
     */
    index(_in: Foundation._NSRange, options: Foundation.NSEnumerationOptions, passingTest: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Swift.Int;
    /**
     * Returns an 
 containing the receiving index set’s objects in the specified range that pass the Block test.
     * @paramLabel passingTest
     */
    indexes(passingTest: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns an 
 containing the receiving index set’s objects in the specified range that pass the Block test.
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexes(options: Foundation.NSEnumerationOptions, passingTest: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns an 
 containing the receiving index set’s objects in the specified range that pass the Block test.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel passingTest
     */
    indexes(_in: Foundation._NSRange, options: Foundation.NSEnumerationOptions, passingTest: (param0: [Swift.Int, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): Foundation.IndexSet;
    /**
     * Executes a given block using each object in the index set, in the specified ranges.
     * @paramLabel _
     */
    enumerateRanges(param1: (param0: [Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each object in the index set, in the specified ranges.
     * @paramLabel options
     * @paramLabel using
     */
    enumerateRanges(options: Foundation.NSEnumerationOptions, using: (param0: [Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Executes a given block using each object in the index set, in the specified ranges.
     * @paramLabel in
     * @paramLabel options
     * @paramLabel using
     */
    enumerateRanges(_in: Foundation._NSRange, options: Foundation.NSEnumerationOptions, using: (param0: [Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Initializes an allocated 
 object with an index set.
     */
    constructor();
    /**
     * Returns an 
 over the elements of this 
.
     */
    makeIterator(): Foundation.NSIndexSetIterator;
    underestimatedCount: Swift.Int
}