import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class MorxLigatureSubtable{
    constructor();
    /**
     * @paramLabel header
     * @paramLabel ligatureActionTableOffset
     * @paramLabel componentTableOffset
     * @paramLabel ligatureTableOffset
     */
    constructor(header: CoreText.STXHeader, ligatureActionTableOffset: Swift.UInt32, componentTableOffset: Swift.UInt32, ligatureTableOffset: Swift.UInt32);
}