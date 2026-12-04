import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSData{
    /**
     * Options for methods used to Base64 encode data.
     */
    export class Base64EncodingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Set the maximum line length to 64 characters, after which a line ending is inserted.
         */
        static lineLength64Characters: Foundation.NSData.Base64EncodingOptions
        /**
         * Set the maximum line length to 76 characters, after which a line ending is inserted.
         */
        static lineLength76Characters: Foundation.NSData.Base64EncodingOptions
        /**
         * When a maximum line length is set, specify that the line ending to insert should include a carriage return.
         */
        static endLineWithCarriageReturn: Foundation.NSData.Base64EncodingOptions
        /**
         * When a maximum line length is set, specify that the line ending to insert should include a line feed.
         */
        static endLineWithLineFeed: Foundation.NSData.Base64EncodingOptions
    }
}