export * from "./Index"
export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A collection that presents the elements of its base collection
 
in reverse order.
 */
export class ReversedCollection<Base>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.ReversedCollection;
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.ReversedCollection
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.ReversedCollection
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base>(after: Swift.ReversedCollection): Swift.ReversedCollection;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base>(before: Swift.ReversedCollection): Swift.ReversedCollection;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Base>(param1: Swift.ReversedCollection, offsetBy: Swift.Int): Swift.ReversedCollection;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Base>(param1: Swift.ReversedCollection, offsetBy: Swift.Int, limitedBy: Swift.ReversedCollection): Swift.ReversedCollection;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Base>(from: Swift.ReversedCollection, to: Swift.ReversedCollection): Swift.Int;
    /**
     * Reversing a reversed collection returns the original collection.
     */
    reversed<Base>(): Base;
}