import * as Swift from 'Swift';

export namespace Dictionary{
    /**
     * An iterator over the members of a 
.
     */
    export class Iterator<Key, Value>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Key, Value>(): [Key, Value];
        /**
         * A mirror that reflects the iterator.
         */
        customMirror: Swift.Mirror
    }
}