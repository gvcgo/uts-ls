import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class sfntNameHeader{
    constructor();
    /**
     * @paramLabel format
     * @paramLabel count
     * @paramLabel stringOffset
     * @paramLabel rec
     */
    constructor(format: Swift.UInt16, count: Swift.UInt16, stringOffset: Swift.UInt16, rec: (CoreText.sfntNameRecord));
}