import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Transaction{
    /**
     * Types of subscription offers.
     */
    export class OfferType{
        /**
         * The offer type as a raw value.
         */
        rawValue: Swift.Int
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        /**
         * An introductory offer.
         */
        static introductory: StoreKit.Transaction.OfferType
        /**
         * A promotional offer.
         */
        static promotional: StoreKit.Transaction.OfferType
        /**
         * An offer with a subscription offer code.
         */
        static code: StoreKit.Transaction.OfferType
        /**
         * The localized text that describes the offer type.
         */
        localizedDescription: Swift.String
    }
}