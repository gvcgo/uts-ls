import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntCMapSubHeader{
    constructor();
    /**
     * @paramLabel format
     * @paramLabel length
     * @paramLabel languageID
     */
    constructor(format: Swift.UInt16, length: Swift.UInt16, languageID: Swift.UInt16);
}