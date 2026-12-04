import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIApplication{
    /**
     * A structure that identifies types of extensions.
     */
    export class ExtensionPointIdentifier{
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The identifier for custom keyboards. 
         */
        static keyboard: UIKit.UIApplication.ExtensionPointIdentifier
    }
}