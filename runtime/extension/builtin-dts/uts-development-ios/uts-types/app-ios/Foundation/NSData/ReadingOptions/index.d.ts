import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSData{
    /**
     * Options for methods used to read data objects. 
     */
    export class ReadingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A hint indicating the file should be mapped into virtual memory, if possible and safe.
         */
        static mappedIfSafe: Foundation.NSData.ReadingOptions
        /**
         * A hint indicating the file should not be stored in the file-system caches.
         */
        static uncached: Foundation.NSData.ReadingOptions
        /**
         * Hint to map the file in if possible.
         */
        static alwaysMapped: Foundation.NSData.ReadingOptions
        /**
         * Deprecated name for 
.
         */
        static dataReadingMapped: Foundation.NSData.ReadingOptions
        /**
         * Deprecated name for 
.
         */
        static mappedRead: Foundation.NSData.ReadingOptions
        /**
         * Deprecated name for 
.
         */
        static uncachedRead: Foundation.NSData.ReadingOptions
    }
}