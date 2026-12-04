import * as Base from 'Base';
import * as Swift from 'Swift';

export namespace JoinedSequence{
    /**
     * An iterator that presents the elements of the sequences traversed
 
by a base iterator, concatenated using a given separator.
     */
    export class Iterator<Base, Base.Element>{
        /**
         * Creates an iterator that presents the elements of 
 sequences
 
concatenated using 
.
         * @paramLabel base
         * @paramLabel separator
         */
        constructor<Base, Separator, Base.Element>(base: Base.Iterator, separator: Separator);
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Base, Base.Element>(): Base.Element.Element;
    }
}