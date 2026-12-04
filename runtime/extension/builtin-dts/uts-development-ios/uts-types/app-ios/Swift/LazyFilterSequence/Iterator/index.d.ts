import * as Swift from 'Swift';
import * as Base from 'Base';

export namespace LazyFilterSequence{
    /**
     * An iterator over the elements traversed by some base iterator that also
 
satisfy a given predicate.
     */
    export class Iterator<Base>{
        /**
         * The underlying iterator whose elements are being filtered.
         */
        base: Base.Iterator
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Base>(): Base.Element;
    }
}