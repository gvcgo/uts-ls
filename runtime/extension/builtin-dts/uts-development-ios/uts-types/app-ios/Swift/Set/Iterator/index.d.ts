import * as Swift from 'Swift';

export namespace Set{
    /**
     * An iterator over the members of a 
.
     */
    export class Iterator<Element>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Element>(): Element;
        /**
         * A mirror that reflects the iterator.
         */
        customMirror: Swift.Mirror
    }
}