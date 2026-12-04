import * as StoreKit from 'StoreKit';
import * as Swift from 'Swift';

export namespace Message{
    /**
     * Reasons for the App Store messages.
     */
    export class Reason{
        /**
         * The raw value of a message reason.
         */
        rawValue: Swift.Int
        /**
         * Initializing a message reason using the raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        /**
         * The App Store sends the messages for a generic reason.
         */
        static generic: StoreKit.Message.Reason
        /**
         * The App Store sends the message when you increase the price of an auto-renewable subscription and the price increase requires the user’s consent.
         */
        static priceIncreaseConsent: StoreKit.Message.Reason
        /**
         * A localized description of the App Store message.
         */
        localizedDescription: Swift.String
    }
}