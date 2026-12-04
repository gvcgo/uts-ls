import * as ProximityReader from 'ProximityReader';
import * as Swift from 'Swift';

export namespace PaymentCardReaderSession{
    /**
     * A secure PIN token that you receive from your participating payment service provider.
     */
    export class PINToken{
        /**
         * The raw token string from your payment service provider.
         */
        rawValue: Swift.String
        /**
         * Creates a token with the string your payment service provider gave you.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
    }
}