import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextContentManager{
    /**
     * Values that control the order in which the framework enumerates text elements.
     */
    export class EnumerationOptions{
        /**
         * Creates a new text element provider with the provided raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Returns whether enumerations start from the end of the text element.
         */
        static reverse: UIKit.NSTextContentManager.EnumerationOptions
    }
}