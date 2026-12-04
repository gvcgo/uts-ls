import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIApplication{
    /**
     * Keys you use to access values in the options dictionary when opening a URL.
     */
    export class OpenURLOptionsKey{
        /**
         * Creates a URL-opening options key with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key containing the bundle ID of the app that sent the open-URL request to your app.
         */
        static sourceApplication: UIKit.UIApplication.OpenURLOptionsKey
        /**
         * A key containing the information passed to a document interaction controller object’s annotation property. 
         */
        static annotation: UIKit.UIApplication.OpenURLOptionsKey
        /**
         * A key containing a flag that indicates whether a document must be copied before you use it.
         */
        static openInPlace: UIKit.UIApplication.OpenURLOptionsKey
        static eventAttribution: UIKit.UIApplication.OpenURLOptionsKey
    }
}