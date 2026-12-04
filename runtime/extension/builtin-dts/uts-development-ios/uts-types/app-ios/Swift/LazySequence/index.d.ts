import * as Swift from 'Swift';
import * as Base from 'Base';

/**
 * A sequence containing the same elements as a 
 sequence, but
 
on which some operations such as 
 and 
 are
 
implemented lazily.
 */
export class LazySequence<Base>{
    /**
     * The position of the first element in a non-empty collection.
     */
    startIndex: Base.Index
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Base.Index
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Base.Indices
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel after
     */
    index<Base>(after: Base.Index): Base.Index;
    /**
     * A Boolean value indicating whether the collection is empty.
     */
    isEmpty: Swift.Bool
    /**
     * Returns the number of elements.
     */
    count: Swift.Int
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Base>(param1: Base.Index, offsetBy: Swift.Int): Base.Index;
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Base>(param1: Base.Index, offsetBy: Swift.Int, limitedBy: Base.Index): Base.Index;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Base>(from: Base.Index, to: Base.Index): Swift.Int;
    /**
     * Returns an index that is the specified distance from the given index,
 
unless that distance is beyond a given limiting index.
     * @paramLabel before
     */
    index<Base>(before: Base.Index): Base.Index;
    /**
     * Returns an iterator over the elements of the collection.
     */
    makeIterator<Base>(): Base.Iterator;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
    /**
     * The 
 (presumably non-lazy) sequence from which 
 was created.
     */
    elements: Base
}