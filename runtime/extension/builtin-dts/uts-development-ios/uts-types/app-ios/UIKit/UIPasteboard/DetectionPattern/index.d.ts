import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIPasteboard{
    /**
     * An object that represents a pattern to detect on the pasteboard, such as a URL, text, or number.
     */
    export class DetectionPattern{
        /**
         * Creates a detection pattern to detect different types of content on the pasteboard.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A pattern that indicates the pasteboard contains a string that consists of a URL.
         */
        static probableWebURL: UIKit.UIPasteboard.DetectionPattern
        /**
         * A pattern that indicates the pasteboard contains a string suitable for use as a web search term. 
         */
        static probableWebSearch: UIKit.UIPasteboard.DetectionPattern
        /**
         * A pattern that indicates the pasteboard contains a string that consists of a numeric value.
         */
        static number: UIKit.UIPasteboard.DetectionPattern
    }
}