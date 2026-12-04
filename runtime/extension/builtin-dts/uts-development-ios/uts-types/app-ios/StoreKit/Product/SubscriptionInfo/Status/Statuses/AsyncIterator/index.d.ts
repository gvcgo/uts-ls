import * as StoreKit from 'StoreKit';

export namespace Product{
    export namespace SubscriptionInfo{
        export namespace Status{
            export namespace Statuses{
                export class AsyncIterator{
                    next(): StoreKit.Product.SubscriptionInfo.Status;
                }
            }
        }
    }
}