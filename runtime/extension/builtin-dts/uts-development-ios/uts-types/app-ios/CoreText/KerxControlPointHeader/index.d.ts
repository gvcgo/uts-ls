import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KerxControlPointHeader{
    constructor();
    /**
     * @paramLabel header
     * @paramLabel flags
     * @paramLabel firstTable
     */
    constructor(header: CoreText.STXHeader, flags: Swift.UInt32, firstTable: (Swift.UInt8));
}