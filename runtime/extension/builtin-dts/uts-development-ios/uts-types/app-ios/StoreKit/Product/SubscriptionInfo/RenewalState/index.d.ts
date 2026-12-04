import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Product{
    export namespace SubscriptionInfo{
        /**
         * The renewal states of auto-renewable subscriptions.
         */
        export class RenewalState{
            /**
             * The raw value of a renewal state.
             */
            rawValue: Swift.Int
            /**
             * Creates a new instance with the specified raw value.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.Int);
            /**
             * The user is currently subscribed.
             */
            static subscribed: StoreKit.Product.SubscriptionInfo.RenewalState
            /**
             * The subscription expired.
             */
            static expired: StoreKit.Product.SubscriptionInfo.RenewalState
            /**
             * The subscription is in a billing retry period.
             */
            static inBillingRetryPeriod: StoreKit.Product.SubscriptionInfo.RenewalState
            /**
             * The subscription is in a billing grace period state.
             */
            static inGracePeriod: StoreKit.Product.SubscriptionInfo.RenewalState
            /**
             * The App Store has revoked the user’s access to the subscription group.
             */
            static revoked: StoreKit.Product.SubscriptionInfo.RenewalState
            localizedDescription: Swift.String
        }
    }
}