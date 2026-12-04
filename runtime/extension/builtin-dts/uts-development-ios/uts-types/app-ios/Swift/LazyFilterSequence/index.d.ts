export * from "./Iterator"

import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A sequence whose elements consist of the elements of some base
 
sequence that also satisfy a given predicate.
 */
export class LazyFilterSequence<Base>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.LazyFilterSequence;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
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
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base>(after: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Base>(after: Base.Index): void;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Base>(from: Base.Index, to: Base.Index): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Base>(param1: Base.Index, offsetBy: Swift.Int): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    formIndex<Base>(param1: Base.Index, offsetBy: Swift.Int): void;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Base>(param1: Base.Index, offsetBy: Swift.Int, limitedBy: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    formIndex<Base>(param1: Base.Index, offsetBy: Swift.Int, limitedBy: Base.Index): Swift.Bool;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base>(before: Base.Index): Base.Index;
    /**
     * Replaces the given index with its successor.
     * @paramLabel before
     */
    formIndex<Base>(before: Base.Index): void;
    /**
     * @paramLabel _
     */
    filter<Base>(param1: (param0: (Base.Element))=> Swift.Bool): Swift.LazyFilterSequence<Base>;
}