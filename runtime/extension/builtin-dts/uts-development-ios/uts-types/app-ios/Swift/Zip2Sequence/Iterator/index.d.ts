import * as Swift from 'Swift';
import * as Sequence2 from 'Sequence2';
import * as Sequence1 from 'Sequence1';

export namespace Zip2Sequence{
    /**
     * An iterator for 
.
     */
    export class Iterator<Sequence1, Sequence2>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Sequence1, Sequence2>(): [Sequence1.Element, Sequence2.Element];
    }
}