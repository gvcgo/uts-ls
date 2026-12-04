import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIApplication{
    /**
     * Options for opening a URL.
     */
    export class OpenExternalURLOptionsKey{
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * URLs must be universal links and have an app configured to open them. 
         */
        static universalLinksOnly: UIKit.UIApplication.OpenExternalURLOptionsKey
        /**
         * An object you use to send tap event attribution data to the browser for Private Click Measurement.
         */
        static eventAttribution: UIKit.UIApplication.OpenExternalURLOptionsKey
    }
}