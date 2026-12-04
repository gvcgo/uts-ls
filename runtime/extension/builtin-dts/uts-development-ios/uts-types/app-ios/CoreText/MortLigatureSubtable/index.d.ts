import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MortLigatureSubtable{
    constructor();
    /**
     * @paramLabel header
     * @paramLabel ligatureActionTableOffset
     * @paramLabel componentTableOffset
     * @paramLabel ligatureTableOffset
     */
    constructor(header: CoreText.STHeader, ligatureActionTableOffset: Swift.UInt16, componentTableOffset: Swift.UInt16, ligatureTableOffset: Swift.UInt16);
}