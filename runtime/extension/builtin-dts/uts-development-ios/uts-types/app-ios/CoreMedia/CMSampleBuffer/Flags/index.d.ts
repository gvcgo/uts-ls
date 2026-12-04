import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMSampleBuffer{
    /**
     * Flags that customize the behavior of framework operations.
     */
    export class Flags{
        rawValue: Swift.UInt32
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        /**
         * Ensure memory involved in audio buffer lists is 16-byte aligned.
         */
        static audioBufferListAssure16ByteAlignment: CoreMedia.CMSampleBuffer.Flags
    }
}