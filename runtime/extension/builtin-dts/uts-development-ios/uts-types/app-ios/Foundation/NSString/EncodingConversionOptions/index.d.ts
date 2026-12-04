import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSString{
    /**
     * Options for converting string encodings.
     */
    export class EncodingConversionOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Allows lossy conversion.
         */
        static allowLossy: Foundation.NSString.EncodingConversionOptions
        /**
         * Specifies an external representation (with a byte-order mark, if necessary, to indicate endianness).
         */
        static externalRepresentation: Foundation.NSString.EncodingConversionOptions
    }
}