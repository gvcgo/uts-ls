export * from "./AsyncIterator"

import * as StoreKit from 'StoreKit';

export namespace Transaction{
    /**
     * An asynchronous sequence of transactions.
     */
    export class Transactions{
        /**
         * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
         */
        makeAsyncIterator(): StoreKit.Transaction.Transactions.AsyncIterator;
    }
}