import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FileWrapper{
    /**
     * Reading options that can be set by the 
 and 
 methods.
     */
    export class ReadingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The option to read files immediately after creating a file wrapper.
         */
        static immediate: Foundation.FileWrapper.ReadingOptions
        /**
         * Whether file mapping for regular file wrappers is disallowed.
         */
        static withoutMapping: Foundation.FileWrapper.ReadingOptions
    }
}