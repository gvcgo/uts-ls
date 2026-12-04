import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSData{
    /**
     * Options to modify the decoding algorithm used to decode Base64 encoded data.
     */
    export class Base64DecodingOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Modify the decoding algorithm so that it ignores unknown non-Base-64 bytes, including line ending characters.
         */
        static ignoreUnknownCharacters: Foundation.NSData.Base64DecodingOptions
    }
}