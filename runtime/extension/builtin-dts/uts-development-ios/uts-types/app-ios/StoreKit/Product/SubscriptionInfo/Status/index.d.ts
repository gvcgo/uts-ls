export * from "./Statuses"

import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

export namespace Product{
    export namespace SubscriptionInfo{
        /**
         * The renewal status information for an auto-renewable subscription.
         */
        export class Status{
            /**
             * The renewal state of the auto-renewable subscription.
             */
            state: StoreKit.Product.SubscriptionInfo.RenewalState
            /**
             * The lastest transaction for the subscription group.
             */
            transaction: StoreKit.VerificationResult<StoreKit.Transaction>
            /**
             * The signed renewal information for the auto-renewable subscription.
             */
            renewalInfo: StoreKit.VerificationResult<StoreKit.Product.SubscriptionInfo.RenewalInfo>
            /**
             * Hashes the essential components of this value by feeding them into the given hasher.
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            /**
             * The hash value.
             */
            hashValue: Swift.Int
            /**
             * The asynchronous sequence that emits status information when a subscription’s status changes.
             */
            static updates: StoreKit.Product.SubscriptionInfo.Status.Statuses
        }
    }
}