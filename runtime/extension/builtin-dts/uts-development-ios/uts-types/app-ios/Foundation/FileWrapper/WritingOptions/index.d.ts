import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FileWrapper{
    /**
     * Writing options that can be set by the 
 method.
     */
    export class WritingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Whether writing is done atomically.
         */
        static atomic: Foundation.FileWrapper.WritingOptions
        /**
         * Whether descendant file wrappers’
 properties are set if the writing succeeds.
         */
        static withNameUpdating: Foundation.FileWrapper.WritingOptions
    }
}