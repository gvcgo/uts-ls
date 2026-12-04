import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KerxSimpleArrayHeader{
    constructor();
    /**
     * @paramLabel rowWidth
     * @paramLabel leftOffsetTable
     * @paramLabel rightOffsetTable
     * @paramLabel theArray
     * @paramLabel firstTable
     */
    constructor(rowWidth: Swift.UInt32, leftOffsetTable: Swift.UInt32, rightOffsetTable: Swift.UInt32, theArray: Swift.UInt32, firstTable: (Swift.UInt32));
}