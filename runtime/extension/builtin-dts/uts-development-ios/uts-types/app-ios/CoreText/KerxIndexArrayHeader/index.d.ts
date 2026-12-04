import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KerxIndexArrayHeader{
    constructor();
    /**
     * @paramLabel flags
     * @paramLabel rowCount
     * @paramLabel columnCount
     * @paramLabel rowIndexTableOffset
     * @paramLabel columnIndexTableOffset
     * @paramLabel kerningArrayOffset
     * @paramLabel kerningVectorOffset
     */
    constructor(flags: Swift.UInt32, rowCount: Swift.UInt16, columnCount: Swift.UInt16, rowIndexTableOffset: Swift.UInt32, columnIndexTableOffset: Swift.UInt32, kerningArrayOffset: Swift.UInt32, kerningVectorOffset: Swift.UInt32);
}