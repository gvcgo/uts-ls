import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Product{
    export namespace SubscriptionOffer{
        /**
         * The types of subscription offers.
         */
        export class OfferType{
            /**
             * A string representing the raw value of the subscription offer type.
             */
            rawValue: Swift.String
            /**
             * A raw value representing a subscription offer type.
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.String);
            /**
             * An introductory offer for a subscription.
             */
            static introductory: StoreKit.Product.SubscriptionOffer.OfferType
            /**
             * A promotional offer.
             */
            static promotional: StoreKit.Product.SubscriptionOffer.OfferType
            localizedDescription: Swift.String
        }
    }
}