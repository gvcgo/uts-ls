import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KerxSubtableHeader{
    constructor();
    /**
     * @paramLabel length
     * @paramLabel stInfo
     * @paramLabel tupleCount
     * @paramLabel fsHeader
     */
    constructor(length: Swift.UInt32, stInfo: Swift.UInt32, tupleCount: Swift.UInt32, fsHeader: CoreText.KerxFormatSpecificHeader);
}