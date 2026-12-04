import * as Swift from 'Swift';

/**
 * A type-erased wrapper over any collection with indices that
 
support bidirectional traversal.
 */
export class AnyBidirectionalCollection<Element>{
    /**
     * Returns an iterator over the elements of this collection.
     */
    makeIterator<Element>(): Swift.AnyIterator<Element>;
    /**
     * @paramLabel _
     */
    dropLast<Element>(param1: Swift.Int): Swift.AnyBidirectionalCollection<Element>;
    /**
     * Returns a subsequence from the start of the collection up to, but not
 
including, the specified position.
     * @paramLabel while
     */
    prefix<Element>(_while: (param0: (Element))=> Swift.Bool): Swift.AnyBidirectionalCollection<Element>;
    /**
     * Returns a subsequence from the specified position to the end of the
 
collection.
     * @paramLabel _
     */
    suffix<Element>(param1: Swift.Int): Swift.AnyBidirectionalCollection<Element>;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * @paramLabel _
     */
    map<Element, T>(param1: (param0: (Element))=> T): T[];
    /**
     * @paramLabel _
     */
    filter<Element>(param1: (param0: (Element))=> Swift.Bool): Element[];
    /**
     * @paramLabel _
     */
    forEach<Element>(param1: (param0: (Element))=> void): void;
    /**
     * @paramLabel while
     */
    drop<Element>(_while: (param0: (Element))=> Swift.Bool): Swift.AnyBidirectionalCollection<Element>;
    /**
     * @paramLabel _
     */
    dropFirst<Element>(param1: Swift.Int): Swift.AnyBidirectionalCollection<Element>;
    /**
     * Returns a subsequence from the start of the collection up to, but not
 
including, the specified position.
     * @paramLabel _
     */
    prefix<Element>(param1: Swift.Int): Swift.AnyBidirectionalCollection<Element>;
    /**
     * Creates an 
 having the same underlying collection as 
.
     * @paramLabel _
     */
    constructor<Element = C.Element, C>(param1: C);
    /**
     * Creates an 
 having the same underlying collection as 
.
     * @paramLabel _
     */
    constructor<Element>(param1: Swift.AnyBidirectionalCollection<Element>);
    /**
     * Creates an 
 having the same underlying collection as 
.
     * @paramLabel _
     */
    constructor<Element = C.Element, C>(param1: C);
    /**
     * Creates an 
 having the same underlying collection as 
.
     * @paramLabel _
     */
    constructor<Element>(param1: Swift.AnyRandomAccessCollection<Element>);
    /**
     * Creates an 
 having the same underlying collection as 
.
     * @paramLabel _
     */
    constructor<Element>(param1: Swift.AnyCollection<Element>);
    /**
     * The position of the first element in a non-empty collection.
     */
    startIndex: Swift.AnyIndex
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.AnyIndex
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Element>(after: Swift.AnyIndex): Swift.AnyIndex;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel after
     */
    formIndex<Element>(after: Swift.AnyIndex): void;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Element>(param1: Swift.AnyIndex, offsetBy: Swift.Int): Swift.AnyIndex;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Element>(param1: Swift.AnyIndex, offsetBy: Swift.Int, limitedBy: Swift.AnyIndex): Swift.AnyIndex;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    formIndex<Element>(param1: Swift.AnyIndex, offsetBy: Swift.Int): void;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    formIndex<Element>(param1: Swift.AnyIndex, offsetBy: Swift.Int, limitedBy: Swift.AnyIndex): Swift.Bool;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Element>(from: Swift.AnyIndex, to: Swift.AnyIndex): Swift.Int;
    /**
     * The number of elements.
     */
    count: Swift.Int
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Element>(before: Swift.AnyIndex): Swift.AnyIndex;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel before
     */
    formIndex<Element>(before: Swift.AnyIndex): void;
}