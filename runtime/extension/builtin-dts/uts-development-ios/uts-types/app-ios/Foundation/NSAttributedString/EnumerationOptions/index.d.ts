import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSAttributedString{
    /**
     * Options for enumerating attributes. 
     */
    export class EnumerationOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Causes the enumeration to occur in reverse.
         */
        static reverse: Foundation.NSAttributedString.EnumerationOptions
        /**
         * If 
 option is supplied, then the longest effective range computation is not performed; the blocks may be invoked with consecutive attribute runs that have the same value.
         */
        static longestEffectiveRangeNotRequired: Foundation.NSAttributedString.EnumerationOptions
    }
}