import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIPasteboard{
    /**
     * Constants that identify the name of a pasteboard.
     */
    export class Name{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The name identifying the General pasteboard, which is used for general copy-cut-paste operations.
         */
        static general: UIKit.UIPasteboard.Name
    }
}