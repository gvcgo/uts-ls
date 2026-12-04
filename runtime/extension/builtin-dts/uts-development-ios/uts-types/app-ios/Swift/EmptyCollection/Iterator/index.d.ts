import * as Swift from 'Swift';

export namespace EmptyCollection{
    /**
     * An iterator that never produces an element.
     */
    export class Iterator<Element>{
        /**
         * Creates an instance.
         */
        constructor<Element>();
        /**
         * Returns 
, indicating that there are no more elements.
         */
        next<Element>(): Element;
    }
}