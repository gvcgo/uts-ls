export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * An enumeration of the elements of a sequence or collection.
 */
export class EnumeratedSequence<Base>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.EnumeratedSequence;
}