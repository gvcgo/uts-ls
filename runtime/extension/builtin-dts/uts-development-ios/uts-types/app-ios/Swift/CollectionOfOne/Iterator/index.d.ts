export namespace CollectionOfOne{
    /**
     * An iterator that produces one or zero instances of an element.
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