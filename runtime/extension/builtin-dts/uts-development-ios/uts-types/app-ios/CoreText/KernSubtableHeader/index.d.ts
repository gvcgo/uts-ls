import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernSubtableHeader{
    constructor();
    /**
     * @paramLabel length
     * @paramLabel stInfo
     * @paramLabel tupleIndex
     * @paramLabel fsHeader
     */
    constructor(length: Swift.Int32, stInfo: Swift.UInt16, tupleIndex: Swift.Int16, fsHeader: CoreText.KernFormatSpecificHeader);
}