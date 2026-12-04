import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A sequence built around an iterator of type 
.
 */
export class IteratorSequence<Base>{
    /**
     * Creates an instance whose iterator is a copy of 
.
     * @paramLabel _
     */
    constructor<Base>(param1: Base);
    /**
     * Advances to the next element and returns it, or 
 if no next element
 
exists.
     */
    next<Base>(): Base.Element;
}