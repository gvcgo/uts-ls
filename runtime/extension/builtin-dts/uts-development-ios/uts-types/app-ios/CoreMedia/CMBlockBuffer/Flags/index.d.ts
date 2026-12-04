import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMBlockBuffer{
    /**
     * A structure that defines feature and control flags.
     */
    export class Flags{
        rawValue: Swift.UInt32
        /**
         * Creates a set containing the elements of the given array literal.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static assureMemoryNow: CoreMedia.CMBlockBuffer.Flags
        static alwaysCopyData: CoreMedia.CMBlockBuffer.Flags
        static dontOptimizeDepth: CoreMedia.CMBlockBuffer.Flags
        static permitEmptyReference: CoreMedia.CMBlockBuffer.Flags
    }
}