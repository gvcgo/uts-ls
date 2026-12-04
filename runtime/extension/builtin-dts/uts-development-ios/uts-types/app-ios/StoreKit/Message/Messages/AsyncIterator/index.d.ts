import * as StoreKit from 'StoreKit';

export namespace Message{
    export namespace Messages{
        /**
         * The asynchronous iterator that produces elements of the asynchronous sequence.
         */
        export class AsyncIterator{
            next(): StoreKit.Message;
        }
    }
}