import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntNameRecord{
    constructor();
    /**
     * @paramLabel platformID
     * @paramLabel scriptID
     * @paramLabel languageID
     * @paramLabel nameID
     * @paramLabel length
     * @paramLabel offset
     */
    constructor(platformID: Swift.UInt16, scriptID: Swift.UInt16, languageID: Swift.UInt16, nameID: Swift.UInt16, length: Swift.UInt16, offset: Swift.UInt16);
}