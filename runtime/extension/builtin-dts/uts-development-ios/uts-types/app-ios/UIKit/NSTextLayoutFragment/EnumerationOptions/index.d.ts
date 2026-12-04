import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextLayoutFragment{
    /**
     * Values that describe options for enumerating text layout fragments.
     */
    export class EnumerationOptions{
        /**
         * Creates an instance of the enumeration with the provided unsigned integer value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Causes the enumeration to start from the last element.
         */
        static reverse: UIKit.NSTextLayoutFragment.EnumerationOptions
        /**
         * When enumerating, tell the layout fragments to estimate their size.
         */
        static estimatesSize: UIKit.NSTextLayoutFragment.EnumerationOptions
        /**
         * When enumerating, tell the layout fragments to layout their contents.
         */
        static ensuresLayout: UIKit.NSTextLayoutFragment.EnumerationOptions
        /**
         * Synthesize the extra line fragment when necessary.
         */
        static ensuresExtraLineFragment: UIKit.NSTextLayoutFragment.EnumerationOptions
    }
}