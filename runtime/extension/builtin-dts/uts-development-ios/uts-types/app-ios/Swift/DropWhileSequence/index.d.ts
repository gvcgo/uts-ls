export * from "./Iterator"

import * as Base from 'Base';
import * as Swift from 'Swift';

/**
 * A sequence that lazily consumes and drops 
 elements from an underlying
 
 iterator before possibly returning the first available element.
 */
export class DropWhileSequence<Base>{
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Base>(): Swift.DropWhileSequence;
    /**
     * @paramLabel while
     */
    drop<Base>(_while: (param0: (Base.Element))=> Swift.Bool): Swift.DropWhileSequence<Base>;
}