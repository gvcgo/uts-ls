import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntCMapExtendedSubHeader{
    constructor();
    /**
     * @paramLabel format
     * @paramLabel reserved
     * @paramLabel length
     * @paramLabel language
     */
    constructor(format: Swift.UInt16, reserved: Swift.UInt16, length: Swift.UInt32, language: Swift.UInt32);
}