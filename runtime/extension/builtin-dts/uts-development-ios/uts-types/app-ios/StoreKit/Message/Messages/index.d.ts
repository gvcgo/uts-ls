export * from "./AsyncIterator"

import * as StoreKit from 'StoreKit';

export namespace Message{
    /**
     * An asynchronous sequence of messages from the App Store.
     */
    export class Messages{
        /**
         * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
         */
        makeAsyncIterator(): StoreKit.Message.Messages.AsyncIterator;
    }
}