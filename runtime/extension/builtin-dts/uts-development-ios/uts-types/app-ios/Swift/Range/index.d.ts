import * as Swift from 'Swift';

/**
 * A half-open interval from a lower bound up to, but not including, an upper
 
bound.
 */
export class Range<Bound>{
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
     * Returns a Boolean value indicating whether the given element is contained
 
within the range.
     * @paramLabel _
     */
    contains<Bound>(param1: Bound): Swift.Bool;
    /**
     * A Boolean value indicating whether the range contains no elements.
     */
    isEmpty: Swift.Bool
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Bound
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Bound
    /**
     * Returns the position immediately after the given index.
     * @paramLabel after
     */
    index<Bound, Bound.Stride>(after: Bound): Bound;
    /**
     * Returns the position immediately after the given index.
     * @paramLabel before
     */
    index<Bound, Bound.Stride>(before: Bound): Bound;
    /**
     * Returns the position immediately after the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Bound, Bound.Stride>(param1: Bound, offsetBy: Swift.Int): Bound;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Bound, Bound.Stride>(from: Bound, to: Bound): Swift.Int;
    /**
     * The indices that are valid for subscripting the range, in ascending
 
order.
     */
    indices: Swift.Range<Bound>
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     */
    constructor<Bound, Bound.Stride>(param1: Swift.ClosedRange<Bound>);
    /**
     * @paramLabel to
     */
    relative<Bound = C.Index, C>(to: C): Swift.Range<Bound>;
    /**
     * Returns a copy of this range clamped to the given limiting range.
     * @paramLabel to
     */
    clamped<Bound>(to: Swift.Range<Bound>): Swift.Range<Bound>;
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
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<Bound>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<Bound>(to: Swift.Encoder): void;
    /**
     * Returns a Boolean value indicating whether this range and the given range
 
contain an element in common.
     * @paramLabel _
     */
    overlaps<Bound>(param1: Swift.Range<Bound>): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether this range and the given range
 
contain an element in common.
     * @paramLabel _
     */
    overlaps<Bound>(param1: Swift.ClosedRange<Bound>): Swift.Bool;
}