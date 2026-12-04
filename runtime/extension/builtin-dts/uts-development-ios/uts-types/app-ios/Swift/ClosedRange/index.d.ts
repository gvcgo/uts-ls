export * from "./Index"

import * as Swift from 'Swift';

/**
 * An interval from a lower bound up to, and including, an upper bound.
 */
export class ClosedRange<Bound>{
    /**
     * The range’s lower bound.
     */
    lowerBound: Bound
    /**
     * The range’s upper bound.
     */
    upperBound: Bound
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel uncheckedBounds
     */
    constructor<Bound>(uncheckedBounds: [Bound, Bound]);
    /**
     * A Boolean value indicating whether the range contains no elements.
     */
    isEmpty: Swift.Bool
    /**
     * @paramLabel to
     */
    relative<Bound = C.Index, C>(to: C): Swift.Range<Bound>;
    /**
     * Returns a Boolean value indicating whether the given element is contained
 
within the range.
     * @paramLabel _
     */
    contains<Bound>(param1: Bound): Swift.Bool;
    /**
     * The position of the first element in the range.
     */
    startIndex: Swift.ClosedRange
    /**
     * The range’s “past the end” position—that is, the position one greater
 
than the last valid subscript argument.
     */
    endIndex: Swift.ClosedRange
    /**
     * Returns the position immediately after the given index.
     * @paramLabel after
     */
    index<Bound, Bound.Stride>(after: Swift.ClosedRange): Swift.ClosedRange;
    /**
     * Returns the position immediately after the given index.
     * @paramLabel before
     */
    index<Bound, Bound.Stride>(before: Swift.ClosedRange): Swift.ClosedRange;
    /**
     * Returns the position immediately after the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Bound, Bound.Stride>(param1: Swift.ClosedRange, offsetBy: Swift.Int): Swift.ClosedRange;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Bound, Bound.Stride>(from: Swift.ClosedRange, to: Swift.ClosedRange): Swift.Int;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<Bound>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of the range.
     */
    description: Swift.String
    /**
     * A textual representation of the range, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
    /**
     * Returns a copy of this range clamped to the given limiting range.
     * @paramLabel to
     */
    clamped<Bound>(to: Swift.ClosedRange<Bound>): Swift.ClosedRange<Bound>;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     */
    constructor<Bound, Bound.Stride>(param1: Swift.Range<Bound>);
    /**
     * @paramLabel _
     */
    overlaps<Bound>(param1: Swift.ClosedRange<Bound>): Swift.Bool;
    /**
     * @paramLabel _
     */
    overlaps<Bound>(param1: Swift.Range<Bound>): Swift.Bool;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<Bound>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<Bound>(to: Swift.Encoder): void;
}