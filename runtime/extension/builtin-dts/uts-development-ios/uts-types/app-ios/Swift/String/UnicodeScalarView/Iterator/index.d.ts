import * as Swift from 'Swift';

export namespace String{
    export namespace UnicodeScalarView{
        /**
         * A type that provides the collection’s iteration interface and
 
encapsulates its iteration state.
         */
        export class Iterator{
            /**
             * Advances to the next element and returns it, or 
 if no next element
 
exists.
             */
            next(): Swift.Unicode.Scalar;
        }
    }
}