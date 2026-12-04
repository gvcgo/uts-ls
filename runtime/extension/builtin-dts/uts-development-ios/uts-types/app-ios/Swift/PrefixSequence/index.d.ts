export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A sequence that only consumes up to 
 elements from an underlying
 
 iterator.
 */
export class PrefixSequence<Base>{
    /**
     * @paramLabel _
     * @paramLabel maxLength
     */
    constructor<Base>(param1: Base, maxLength: Swift.Int);
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.PrefixSequence;
    /**
     * Returns a sequence containing the initial, consecutive elements that
 
satisfy the given predicate.
     * @paramLabel _
     */
    prefix<Base>(param1: Swift.Int): Swift.PrefixSequence<Base>;
}