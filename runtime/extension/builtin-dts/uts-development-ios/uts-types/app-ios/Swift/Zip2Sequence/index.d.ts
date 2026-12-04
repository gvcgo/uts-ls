export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A sequence of pairs built out of two underlying sequences.
 */
export class Zip2Sequence<Sequence1, Sequence2>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Sequence1, Sequence2>(): Swift.Zip2Sequence;
    /**
     * A value less than or equal to the number of elements in the sequence,
 
calculated nondestructively.
     */
    underestimatedCount: Swift.Int
}