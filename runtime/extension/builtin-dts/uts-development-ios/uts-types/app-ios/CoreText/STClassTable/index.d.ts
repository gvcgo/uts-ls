import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class STClassTable{
    constructor();
    /**
     * @paramLabel firstGlyph
     * @paramLabel nGlyphs
     * @paramLabel classes
     */
    constructor(firstGlyph: Swift.UInt16, nGlyphs: Swift.UInt16, classes: (Swift.UInt8));
}