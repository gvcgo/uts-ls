import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class SFNTLookupVectorHeader{
    constructor();
    /**
     * @paramLabel valueSize
     * @paramLabel firstGlyph
     * @paramLabel count
     * @paramLabel values
     */
    constructor(valueSize: Swift.UInt16, firstGlyph: Swift.UInt16, count: Swift.UInt16, values: (Swift.UInt8));
}