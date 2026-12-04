export * from "./Index"
export * from "./RangeView"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A collection of unique integer values that represent the indexes of elements in another collection. 
 */
export class IndexSet{
    /**
     * Initializes an index set with a range of integers.
     * @paramLabel integersIn
     */
    constructor(integersIn: Swift.Range<Swift.Int>);
    /**
     * Initializes an index set with a range of integers.
     * @paramLabel integersIn
     */
    constructor<R>(integersIn: R);
    /**
     * Initializes an index set with a range of integers.
     * @paramLabel integer
     */
    constructor(integer: Swift.Int);
    /**
     * Initializes an index set with a range of integers.
     */
    constructor();
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    count: Swift.Int
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator(): Swift.IndexingIterator<Foundation.IndexSet>;
    /**
     * Returns a 
-based view of the entire contents of 
.
     */
    rangeView: Foundation.IndexSet.RangeView
    /**
     * Returns a 
-based view of 
.
     * @paramLabel of
     */
    rangeView(of: Swift.Range<Swift.Int>): Foundation.IndexSet.RangeView;
    /**
     * Returns a 
-based view of 
.
     * @paramLabel of
     */
    rangeView<R>(of: R): Foundation.IndexSet.RangeView;
    /**
     * The beginning index in the set.
     */
    startIndex: Foundation.IndexSet.Index
    /**
     * The ending index in the set.
     */
    endIndex: Foundation.IndexSet.Index
    /**
     * The first element of the collection.
     */
    first: Swift.Int
    /**
     * The last element of the collection.
     */
    last: Swift.Int
    /**
     * Returns an integer contained in 
 which is greater than 
, or 
 if a result could not be found.
     * @paramLabel _
     */
    integerGreaterThan(param1: Swift.Int): Swift.Int;
    /**
     * Returns an integer contained in 
 which is less than 
, or 
 if a result could not be found.
     * @paramLabel _
     */
    integerLessThan(param1: Swift.Int): Swift.Int;
    /**
     * Returns an integer contained in 
 which is greater than or equal to 
, or 
 if a result could not be found.
     * @paramLabel _
     */
    integerGreaterThanOrEqualTo(param1: Swift.Int): Swift.Int;
    /**
     * Returns an integer contained in 
 which is less than or equal to 
, or 
 if a result could not be found.
     * @paramLabel _
     */
    integerLessThanOrEqualTo(param1: Swift.Int): Swift.Int;
    /**
     * Return a 
 which can be used to subscript the index set.
     * @paramLabel in
     */
    indexRange(_in: Swift.Range<Swift.Int>): Swift.Range<Foundation.IndexSet.Index>;
    /**
     * Return a 
 which can be used to subscript the index set.
     * @paramLabel in
     */
    indexRange<R>(_in: R): Swift.Range<Foundation.IndexSet.Index>;
    /**
     * Returns the count of integers in 
 that intersect 
.
     * @paramLabel in
     */
    count(_in: Swift.Range<Swift.Int>): Swift.Int;
    /**
     * Returns the count of integers in 
 that intersect 
.
     * @paramLabel in
     */
    count<R>(_in: R): Swift.Int;
    /**
     * Returns a Boolean value indicating whether the sequence contains an element that satisfies the given predicate.
     * @paramLabel _
     */
    contains(param1: Swift.Int): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the sequence contains an element that satisfies the given predicate.
     * @paramLabel integersIn
     */
    contains(integersIn: Swift.Range<Swift.Int>): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the sequence contains an element that satisfies the given predicate.
     * @paramLabel integersIn
     */
    contains<R>(integersIn: R): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the sequence contains an element that satisfies the given predicate.
     * @paramLabel integersIn
     */
    contains(integersIn: Foundation.IndexSet): Swift.Bool;
    /**
     * Returns 
 if 
 intersects any of the integers in 
.
     * @paramLabel integersIn
     */
    intersects(integersIn: Swift.Range<Swift.Int>): Swift.Bool;
    /**
     * Returns 
 if 
 intersects any of the integers in 
.
     * @paramLabel integersIn
     */
    intersects<R>(integersIn: R): Swift.Bool;
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel after
     */
    index(after: Foundation.IndexSet.Index): Foundation.IndexSet.Index;
    /**
     * Offsets the given index by the specified distance, or so that it equals the given limiting index.
     * @paramLabel after
     */
    formIndex(after: Foundation.IndexSet.Index): void;
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel before
     */
    index(before: Foundation.IndexSet.Index): Foundation.IndexSet.Index;
    /**
     * Offsets the given index by the specified distance, or so that it equals the given limiting index.
     * @paramLabel before
     */
    formIndex(before: Foundation.IndexSet.Index): void;
    /**
     * Union the 
 with 
.
     * @paramLabel _
     */
    formUnion(param1: Foundation.IndexSet): void;
    /**
     * Union the 
 with 
.
     * @paramLabel _
     */
    union(param1: Foundation.IndexSet): Foundation.IndexSet;
    /**
     * Exclusive or the 
 with 
.
     * @paramLabel _
     */
    symmetricDifference(param1: Foundation.IndexSet): Foundation.IndexSet;
    /**
     * Exclusive or the 
 with 
.
     * @paramLabel _
     */
    formSymmetricDifference(param1: Foundation.IndexSet): void;
    /**
     * Intersects the 
 with 
.
     * @paramLabel _
     */
    intersection(param1: Foundation.IndexSet): Foundation.IndexSet;
    /**
     * Intersects the 
 with 
.
     * @paramLabel _
     */
    formIntersection(param1: Foundation.IndexSet): void;
    /**
     * Insert a range of integers into the 
.
     * @paramLabel _
     */
    insert(param1: Swift.Int): [Swift.Bool, Swift.Int];
    /**
     * Insert an integer into the 
.
     * @paramLabel with
     */
    update(_with: Swift.Int): Swift.Int;
    /**
     * Remove a range of integers from the 
.
     * @paramLabel _
     */
    remove(param1: Swift.Int): Swift.Int;
    /**
     * Remove all values from the 
.
     */
    removeAll(): void;
    /**
     * Insert a range of integers into the 
.
     * @paramLabel integersIn
     */
    insert(integersIn: Swift.Range<Swift.Int>): void;
    /**
     * Insert a range of integers into the 
.
     * @paramLabel integersIn
     */
    insert<R>(integersIn: R): void;
    /**
     * Remove a range of integers from the 
.
     * @paramLabel integersIn
     */
    remove(integersIn: Swift.Range<Swift.Int>): void;
    /**
     * Remove a range of integers from the 
.
     * @paramLabel integersIn
     */
    remove(integersIn: Swift.ClosedRange<Swift.Int>): void;
    isEmpty: Swift.Bool
    /**
     * Returns an IndexSet filtered according to the result of 
.
     * @paramLabel in
     * @paramLabel includeInteger
     */
    filteredIndexSet(_in: Swift.Range<Swift.Int>, includeInteger: (param0: (Swift.Int))=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns an IndexSet filtered according to the result of 
.
     * @paramLabel in
     * @paramLabel includeInteger
     */
    filteredIndexSet(_in: Swift.ClosedRange<Swift.Int>, includeInteger: (param0: (Swift.Int))=> Swift.Bool): Foundation.IndexSet;
    /**
     * Returns an IndexSet filtered according to the result of 
.
     * @paramLabel includeInteger
     */
    filteredIndexSet(includeInteger: (param0: (Swift.Int))=> Swift.Bool): Foundation.IndexSet;
    /**
     * For a positive delta, shifts the indexes in [index, INT_MAX] to the right, thereby inserting an “empty space” [index, delta], for a negative delta, shifts the indexes in [index, INT_MAX] to the left, thereby deleting the indexes in the range [index - delta, delta].
     * @paramLabel startingAt
     * @paramLabel by
     */
    shift(startingAt: Swift.Int, by: Swift.Int): void;
    /**
     * The computed hash value for the index set.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the index set.
     */
    description: Swift.String
    /**
     * A textual description of the index set suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the index set.
     */
    customMirror: Swift.Mirror
    /**
     * Initializes an index set with a range of integers.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}