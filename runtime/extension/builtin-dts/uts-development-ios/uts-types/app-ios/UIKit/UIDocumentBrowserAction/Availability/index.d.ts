import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIDocumentBrowserAction{
    /**
     * Values that determine where the action can appear in the document browser.
     */
    export class Availability{
        /**
         * Returns a newly instantiated availability instance.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.Int);
        rawValue: Swift.Int
        /**
         * An action that appears in the Edit Menu when the user long presses a supported document.
         */
        static menu: UIKit.UIDocumentBrowserAction.Availability
        /**
         * An action that appears in the navigation bar when the user puts the document browser in Select mode.
         */
        static navigationBar: UIKit.UIDocumentBrowserAction.Availability
    }
}