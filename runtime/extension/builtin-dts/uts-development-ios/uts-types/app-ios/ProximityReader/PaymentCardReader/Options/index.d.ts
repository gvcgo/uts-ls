import * as ProximityReader from 'ProximityReader';

export namespace PaymentCardReader{
    /**
     * Additional information you use to configure a payment card reader.
     */
    export class Options{
        /**
         * A global list of merchants to use when reading loyalty cards.
         */
        vasMerchants: ProximityReader.VASRequest.Merchant[]
        /**
         * Creates a new options structure with the specified list of merchants.
         * @paramLabel vasMerchants
         */
        constructor(vasMerchants: ProximityReader.VASRequest.Merchant[]);
    }
}