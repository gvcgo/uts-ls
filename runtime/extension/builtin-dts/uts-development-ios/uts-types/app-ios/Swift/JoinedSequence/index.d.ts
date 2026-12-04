export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A sequence that presents the elements of a base sequence of sequences
 
concatenated using a given separator.
 */
export class JoinedSequence<Base, Base.Element>{
    /**
     * Creates an iterator that presents the elements of the sequences
 
traversed by 
, concatenated using 
.
     * @paramLabel base
     * @paramLabel separator
     */
    constructor<Base, Separator, Base.Element>(base: Base, separator: Separator);
    /**
     * Return an iterator over the elements of this sequence.
     */
    makeIterator<Base, Base.Element>(): Swift.JoinedSequence;
}