import * as ProximityReader from 'ProximityReader';
import * as Swift from 'Swift';

export namespace PaymentCardReader{
    /**
     * A secure token that you receive from your participating payment service provider.
     */
    export class Token{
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