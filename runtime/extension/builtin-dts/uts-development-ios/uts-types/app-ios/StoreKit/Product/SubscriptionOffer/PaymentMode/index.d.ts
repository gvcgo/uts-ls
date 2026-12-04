import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Product{
    export namespace SubscriptionOffer{
        /**
         * The payment modes for subscription offers.
         */
        export class PaymentMode{
            rawValue: Swift.String
            /**
             * @paramLabel rawValue
             */
            constructor(rawValue: Swift.String);
            /**
             * A payment mode of a product discount that indicates the discount applies over a single or multiple billing periods.
             */
            static payAsYouGo: StoreKit.Product.SubscriptionOffer.PaymentMode
            /**
             * A payment mode of a product discount that indicates the discount is paid up front.
             */
            static payUpFront: StoreKit.Product.SubscriptionOffer.PaymentMode
            /**
             * A payment mode of a product discount that indicates a free trial offer.
             */
            static freeTrial: StoreKit.Product.SubscriptionOffer.PaymentMode
            localizedDescription: Swift.String
        }
    }
}