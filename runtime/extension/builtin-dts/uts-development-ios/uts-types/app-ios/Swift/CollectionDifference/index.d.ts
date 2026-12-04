export * from "./Index"
export * from "./Change"

import * as Swift from 'Swift';

/**
 * A collection of insertions and removals that describe the difference
 
between two ordered collection states.
 */
export class CollectionDifference<ChangeElement>{
    /**
     * The insertions contained by this difference, from lowest offset to
 
highest.
     */
    insertions: Swift.CollectionDifference[]
    /**
     * The removals contained by this difference, from lowest offset to highest.
     */
    removals: Swift.CollectionDifference[]
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     */
    constructor<ChangeElement, Changes>(param1: Changes);
    inverse<ChangeElement>(): Swift.CollectionDifference<ChangeElement>;
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.CollectionDifference
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.CollectionDifference
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<ChangeElement>(after: Swift.CollectionDifference): Swift.CollectionDifference;
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel before
     */
    index<ChangeElement>(before: Swift.CollectionDifference): Swift.CollectionDifference;
    /**
     * Replaces the given index with its successor.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    formIndex<ChangeElement>(param1: Swift.CollectionDifference, offsetBy: Swift.Int): void;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<ChangeElement>(from: Swift.CollectionDifference, to: Swift.CollectionDifference): Swift.Int;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<ChangeElement>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Returns a new collection difference with associations between individual
 
elements that have been removed and inserted only once.
     */
    inferringMoves<ChangeElement>(): Swift.CollectionDifference<ChangeElement>;
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<ChangeElement>(to: Swift.Encoder): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<ChangeElement>(from: Swift.Decoder);
}