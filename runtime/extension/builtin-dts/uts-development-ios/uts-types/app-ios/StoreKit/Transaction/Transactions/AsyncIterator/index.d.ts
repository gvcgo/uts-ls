import * as StoreKit from 'StoreKit';

export namespace Transaction{
    export namespace Transactions{
        /**
         * The asynchronous iterator that produces elements of the asynchronous sequence.
         */
        export class AsyncIterator{
            /**
             * Advances to the next element and returns either the element or 
 if there isn’t a next element.
             */
            next(): StoreKit.VerificationResult<StoreKit.Transaction>;
        }
    }
}