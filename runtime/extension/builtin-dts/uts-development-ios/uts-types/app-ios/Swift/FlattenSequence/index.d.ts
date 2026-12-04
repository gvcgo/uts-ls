export * from "./Index"
export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A sequence consisting of all the elements contained in each segment
 
contained in some 
 sequence.
 */
export class FlattenSequence<Base, Base.Element>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base, Base.Element>(): Swift.FlattenSequence;
    /**
     * The position of the first element in a non-empty collection.
     */
    startIndex: Swift.FlattenSequence
    /**
     * The collection’s “past the end” position.
     */
    endIndex: Swift.FlattenSequence
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Base, Base.Element>(after: Swift.FlattenSequence): Swift.FlattenSequence;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Base, Base.Element>(after: Swift.FlattenSequence): void;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Base, Base.Element>(from: Swift.FlattenSequence, to: Swift.FlattenSequence): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Base, Base.Element>(param1: Swift.FlattenSequence, offsetBy: Swift.Int): Swift.FlattenSequence;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    formIndex<Base, Base.Element>(param1: Swift.FlattenSequence, offsetBy: Swift.Int): void;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Base, Base.Element>(param1: Swift.FlattenSequence, offsetBy: Swift.Int, limitedBy: Swift.FlattenSequence): Swift.FlattenSequence;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    formIndex<Base, Base.Element>(param1: Swift.FlattenSequence, offsetBy: Swift.Int, limitedBy: Swift.FlattenSequence): Swift.Bool;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<Base, Base.Element>(before: Swift.FlattenSequence): Swift.FlattenSequence;
    /**
     * Replaces the given index with its successor.
     * @paramLabel before
     */
    formIndex<Base, Base.Element>(before: Swift.FlattenSequence): void;
}