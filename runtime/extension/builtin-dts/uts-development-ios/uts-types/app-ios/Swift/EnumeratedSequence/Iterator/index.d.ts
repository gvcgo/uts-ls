import * as Base from 'Base';
import * as Swift from 'Swift';

export namespace EnumeratedSequence{
    /**
     * The iterator for 
.
     */
    export class Iterator<Base>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Base>(): [Swift.Int, Base.Element];
    }
}