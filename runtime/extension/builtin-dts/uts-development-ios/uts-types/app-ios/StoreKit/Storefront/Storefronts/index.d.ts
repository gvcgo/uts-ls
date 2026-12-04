export * from "./AsyncIterator"

import * as StoreKit from 'StoreKit';

export namespace Storefront{
    /**
     * An asynchronous sequence that listens for changes to the storefront.
     */
    export class Storefronts{
        /**
         * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
         */
        makeAsyncIterator(): StoreKit.Storefront.Storefronts.AsyncIterator;
    }
}