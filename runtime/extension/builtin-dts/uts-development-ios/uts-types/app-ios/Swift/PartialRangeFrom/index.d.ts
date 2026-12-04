export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A partial interval extending upward from a lower bound.
 */
export class PartialRangeFrom<Bound>{
    lowerBound: Bound
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     */
    constructor<Bound>(param1: Bound);
    /**
     * @paramLabel to
     */
    relative<Bound = C.Index, C>(to: C): Swift.Range<Bound>;
    /**
     * Returns a Boolean value indicating whether the given element is contained
 
within the range expression.
     * @paramLabel _
     */
    contains<Bound>(param1: Bound): Swift.Bool;
    /**
     * Returns an iterator for this sequence.
     */
    makeIterator<Bound, Bound.Stride>(): Swift.PartialRangeFrom;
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