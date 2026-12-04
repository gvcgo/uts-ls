import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernSimpleArrayHeader{
    constructor();
    /**
     * @paramLabel rowWidth
     * @paramLabel leftOffsetTable
     * @paramLabel rightOffsetTable
     * @paramLabel theArray
     * @paramLabel firstTable
     */
    constructor(rowWidth: Swift.UInt16, leftOffsetTable: Swift.UInt16, rightOffsetTable: Swift.UInt16, theArray: Swift.UInt16, firstTable: (Swift.UInt16));
}