export * from "./Iterator"

import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A 
 whose elements consist of those in a 
 
 passed through a transform function returning 
.
 
These elements are computed lazily, each time they’re read, by
 
calling the transform function on a base element.
 */
export class LazyMapSequence<Base, Element>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base, Element>(): Swift.LazyMapSequence;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Base.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Base.Index
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel after
     */
    index<Base, Element>(after: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Base, Element>(after: Base.Index): void;
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Base.Indices
    /**
     * A Boolean value indicating whether the collection is empty.
     */
    isEmpty: Swift.Bool
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Base, Element>(param1: Base.Index, offsetBy: Swift.Int): Base.Index;
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Base, Element>(param1: Base.Index, offsetBy: Swift.Int, limitedBy: Base.Index): Base.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Base, Element>(from: Base.Index, to: Base.Index): Swift.Int;
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel before
     */
    index<Base, Element>(before: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel before
     */
    formIndex<Base, Element>(before: Base.Index): void;
    /**
     * @paramLabel _
     */
    map<Base, Element, ElementOfResult>(param1: (param0: (Element))=> ElementOfResult): Swift.LazyMapSequence<Base, ElementOfResult>;
    /**
     * @paramLabel _
     */
    map<Base, Element, ElementOfResult>(param1: (param0: (Element))=> ElementOfResult): Swift.LazyMapSequence<Base, ElementOfResult>;
}