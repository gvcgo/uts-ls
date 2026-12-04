import * as Swift from 'Swift';
import * as Base from 'Base';

export namespace LazyMapSequence{
    /**
     * A type that provides the sequence’s iteration interface and
 
encapsulates its iteration state.
     */
    export class Iterator<Base, Element>{
        base: Base.Iterator
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Base, Element>(): Element;
    }
}