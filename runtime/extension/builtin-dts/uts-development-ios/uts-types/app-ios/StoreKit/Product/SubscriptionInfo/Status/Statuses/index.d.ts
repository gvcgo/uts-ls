export * from "./AsyncIterator"

import * as StoreKit from 'StoreKit';

export namespace Product{
    export namespace SubscriptionInfo{
        export namespace Status{
            /**
             * An asynchronous sequence that listens for new subscription status information.
             */
            export class Statuses{
                /**
                 * Creates the asynchronous iterator that produces elements of this asynchronous sequence.
                 */
                makeAsyncIterator(): StoreKit.Product.SubscriptionInfo.Status.Statuses.AsyncIterator;
            }
        }
    }
}