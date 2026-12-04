export * from "./Iterator"

import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A sequence whose elements consist of the elements that follow the initial
 
consecutive elements of some base sequence that satisfy a given predicate.
 */
export class LazyDropWhileSequence<Base>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.LazyDropWhileSequence;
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
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base>(after: Base.Index): Base.Index;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base>(before: Base.Index): Base.Index;
}