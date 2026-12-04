import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernStateHeader{
    constructor();
    /**
     * @paramLabel header
     * @paramLabel valueTable
     * @paramLabel firstTable
     */
    constructor(header: CoreText.STHeader, valueTable: Swift.UInt16, firstTable: (Swift.UInt8));
}