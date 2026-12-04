import * as ProximityReader from 'ProximityReader';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace VASRequest{
    /**
     * The identity of a merchant that offers a loyalty program.
     */
    export class Merchant{
        /**
         * The stable identity of the entity associated with this instance.
         */
        id: Swift.String
        /**
         * The URL to display to the customer if the matching loyalty or reward ID isn’t found.
         */
        url: Foundation.URL
        /**
         * A Boolean value that indicates whether to send only the merchant URL to the customer’s device without requesting data.
         */
        shouldSendURLOnly: Swift.Bool
        /**
         * The localized name of the merchant or corresponding loyalty program.
         */
        localizedName: Swift.String
        /**
         * Creates a new merchant object with the specified information.
         * @paramLabel id
         * @paramLabel url
         * @paramLabel shouldSendURLOnly
         * @paramLabel localizedName
         */
        constructor(id: Swift.String, url: Foundation.URL, shouldSendURLOnly: Swift.Bool, localizedName: Swift.String);
    }
}