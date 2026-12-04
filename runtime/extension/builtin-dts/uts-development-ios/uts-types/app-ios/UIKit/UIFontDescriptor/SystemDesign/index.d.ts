import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIFontDescriptor{
    /**
     * Constants that describe the system-defined typeface designs.
     */
    export class SystemDesign{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The default typeface for an app’s user interface.
         */
        static default: UIKit.UIFontDescriptor.SystemDesign
        /**
         * The rounded variant of the default typeface.
         */
        static rounded: UIKit.UIFontDescriptor.SystemDesign
        /**
         * The serif variant of the default typeface.
         */
        static serif: UIKit.UIFontDescriptor.SystemDesign
        /**
         * The monospace variant of the default typeface.
         */
        static monospaced: UIKit.UIFontDescriptor.SystemDesign
    }
}