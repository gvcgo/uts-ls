import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace NSTextTab{
    /**
     * The terminating character for a tab column.
     */
    export class OptionKey{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The value is an 
 object. 
         */
        static columnTerminators: UIKit.NSTextTab.OptionKey
    }
}