import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UINib{
    /**
     * Options that specify how to unarchive and instantiate the nib.
     */
    export class OptionsKey{
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The replacements for any proxy objects in the nib file.
         */
        static externalObjects: UIKit.UINib.OptionsKey
    }
}