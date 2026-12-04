import * as Swift from 'Swift';
import * as Base from 'Base';

export namespace LazyDropWhileSequence{
    /**
     * An iterator over the elements traversed by a base iterator that follow the
 
initial consecutive elements that satisfy a given predicate.
     */
    export class Iterator<Base>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Base>(): Base.Element;
    }
}