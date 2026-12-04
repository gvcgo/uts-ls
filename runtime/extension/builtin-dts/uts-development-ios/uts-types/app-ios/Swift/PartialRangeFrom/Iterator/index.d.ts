import * as Swift from 'Swift';

export namespace PartialRangeFrom{
    /**
     * The iterator for a 
 instance.
     */
    export class Iterator<Bound, Bound.Stride>{
        /**
         * Advances to the next element and returns it, or 
 if no next
 
element exists.
         */
        next<Bound, Bound.Stride>(): Bound;
    }
}