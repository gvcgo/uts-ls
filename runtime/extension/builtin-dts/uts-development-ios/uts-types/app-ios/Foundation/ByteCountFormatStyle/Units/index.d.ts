import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace ByteCountFormatStyle{
    export class Units{
        rawValue: Swift.UInt
        /**
         * Creates a new instance by decoding from the given decoder, when the type’s 
 is 
.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        static bytes: Foundation.ByteCountFormatStyle.Units
        static kb: Foundation.ByteCountFormatStyle.Units
        static mb: Foundation.ByteCountFormatStyle.Units
        static gb: Foundation.ByteCountFormatStyle.Units
        static tb: Foundation.ByteCountFormatStyle.Units
        static pb: Foundation.ByteCountFormatStyle.Units
        static eb: Foundation.ByteCountFormatStyle.Units
        static zb: Foundation.ByteCountFormatStyle.Units
        static ybOrHigher: Foundation.ByteCountFormatStyle.Units
        static all: Foundation.ByteCountFormatStyle.Units
        static default: Foundation.ByteCountFormatStyle.Units
    }
}