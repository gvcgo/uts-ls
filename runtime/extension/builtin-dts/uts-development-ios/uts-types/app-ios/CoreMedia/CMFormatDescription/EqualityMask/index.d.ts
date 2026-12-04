import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    /**
     * A type that describes format description equality masks.
     */
    export class EqualityMask{
        rawValue: Swift.UInt32
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static streamBasicDescription: CoreMedia.CMFormatDescription.EqualityMask
        static magicCookie: CoreMedia.CMFormatDescription.EqualityMask
        static channelLayout: CoreMedia.CMFormatDescription.EqualityMask
        static extensions: CoreMedia.CMFormatDescription.EqualityMask
        static all: CoreMedia.CMFormatDescription.EqualityMask
    }
}