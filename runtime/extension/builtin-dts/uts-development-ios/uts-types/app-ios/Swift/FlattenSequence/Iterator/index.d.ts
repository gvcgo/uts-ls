import * as Swift from 'Swift';
import * as Base from 'Base';

export namespace FlattenSequence{
    /**
     * A type that provides the sequence’s iteration interface and
 
encapsulates its iteration state.
     */
    export class Iterator<Base, Base.Element>{
        /**
         * Advances to the next element and returns it, or 
 if no next element
 
exists.
         */
        next<Base, Base.Element>(): Base.Element.Element;
    }
}