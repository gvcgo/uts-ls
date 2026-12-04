export * from "./Status"
export * from "./RenewalInfo"
export * from "./RenewalState"

import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

export namespace Product{
    /**
     * Information about an auto-renewable subscription such as its status, period, subscription group, and subscription offer details.
     */
    export class SubscriptionInfo{
        /**
         * Information about the introductory offer available for this auto-renewable subscription.
         */
        introductoryOffer: StoreKit.Product.SubscriptionOffer
        /**
         * An array of promotional offers available for the auto-renewable subscription.
         */
        promotionalOffers: StoreKit.Product.SubscriptionOffer[]
        /**
         * The subscription group identifier for this subscription.
         */
        subscriptionGroupID: Swift.String
        /**
         * The duration of time between subscription renewals.
         */
        subscriptionPeriod: StoreKit.Product.SubscriptionPeriod
        /**
         * A Boolean value that indicates whether the customer is eligible for an introductory offer.
         */
        isEligibleForIntroOffer: Swift.Bool
        /**
         * Returns a Boolean value that determines the customer's eligibility for an introductory offer within the provided subscription group.
         * @paramLabel for
         */
        static isEligibleForIntroOffer(_for: Swift.String): Swift.Bool;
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
         * An array that contains status information for a subscription group, including renewal and transaction information.
         */
        status: StoreKit.Product.SubscriptionInfo.Status[]
        /**
         * Gets the subscription status for a subscription group identifier.
         * @paramLabel for
         */
        static status(_for: Swift.String): StoreKit.Product.SubscriptionInfo.Status[];
    }
}