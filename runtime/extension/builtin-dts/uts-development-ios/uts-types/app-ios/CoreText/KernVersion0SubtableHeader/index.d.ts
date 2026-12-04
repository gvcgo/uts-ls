import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernVersion0SubtableHeader{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel length
     * @paramLabel stInfo
     * @paramLabel fsHeader
     */
    constructor(version: Swift.UInt16, length: Swift.UInt16, stInfo: Swift.UInt16, fsHeader: CoreText.KernFormatSpecificHeader);
}