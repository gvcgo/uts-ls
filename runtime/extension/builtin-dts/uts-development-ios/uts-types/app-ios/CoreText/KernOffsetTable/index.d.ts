import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class KernOffsetTable{
    constructor();
    /**
     * @paramLabel firstGlyph
     * @paramLabel nGlyphs
     * @paramLabel offsetTable
     */
    constructor(firstGlyph: Swift.UInt16, nGlyphs: Swift.UInt16, offsetTable: (Swift.UInt16));
}