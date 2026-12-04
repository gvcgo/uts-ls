import * as Swift from 'Swift';

/**
 * A partial half-open interval up to, but not including, an upper bound.
 */
export class PartialRangeUpTo<Bound>{
    upperBound: Bound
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