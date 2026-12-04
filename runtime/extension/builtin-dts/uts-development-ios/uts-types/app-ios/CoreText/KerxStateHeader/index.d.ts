import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KerxStateHeader{
    constructor();
    /**
     * @paramLabel header
     * @paramLabel valueTable
     * @paramLabel firstTable
     */
    constructor(header: CoreText.STXHeader, valueTable: Swift.UInt32, firstTable: (Swift.UInt8));
}