import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIPasteboard{
    /**
     * Options for describing pasteboard privacy. Use these options with the 
 method. Options that you set apply to all the items on a pasteboard.
     */
    export class OptionsKey{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An 
 value that specifies the time and date that you want the system to remove the pasteboard items from the pasteboard.
         */
        static expirationDate: UIKit.UIPasteboard.OptionsKey
        /**
         * A Boolean value, expressed as an 
 type, that specifies that the pasteboard items should not be available to other devices through the Handoff feature.
         */
        static localOnly: UIKit.UIPasteboard.OptionsKey
    }
}