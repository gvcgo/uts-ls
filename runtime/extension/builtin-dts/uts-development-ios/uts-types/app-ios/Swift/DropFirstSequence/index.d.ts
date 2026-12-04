import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A sequence that lazily consumes and drops 
 elements from an underlying
 
 iterator before possibly returning the first available element.
 */
export class DropFirstSequence<Base>{
    /**
     * @paramLabel _
     * @paramLabel dropping
     */
    constructor<Base>(param1: Base, dropping: Swift.Int);
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Base.Iterator;
    /**
     * @paramLabel _
     */
    dropFirst<Base>(param1: Swift.Int): Swift.DropFirstSequence<Base>;
}