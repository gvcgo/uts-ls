export * from "./PaymentMode"
export * from "./OfferType"

import * as Foundation from 'Foundation';
import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Product{
    /**
     * Information about a subscription offer that you configured in App Store Connect.
     */
    export class SubscriptionOffer{
        /**
         * The promotional offer identifier.
         */
        id: Swift.String
        /**
         * The type of subscription offer, either introductory or promotional.
         */
        type: StoreKit.Product.SubscriptionOffer.OfferType
        /**
         * The decimal representation of the discounted price of the subscription offer. 
         */
        price: Foundation.Decimal
        /**
         * The localized string representation of the discounted price of the subscription offer. 
         */
        displayPrice: Swift.String
        /**
         * The subscription period for the subscription offer.
         */
        period: StoreKit.Product.SubscriptionPeriod
        /**
         * The number of periods that the subscription offer renews for.
         */
        periodCount: Swift.Int
        /**
         * The offer's payment mode.
         */
        paymentMode: StoreKit.Product.SubscriptionOffer.PaymentMode
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
    }
}