export namespace UnsafeBufferPointer{
    /**
     * An iterator for the elements in the buffer referenced by an
 
 or 
 instance.
     */
    export class Iterator<Element>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Element>(): Element;
    }
}