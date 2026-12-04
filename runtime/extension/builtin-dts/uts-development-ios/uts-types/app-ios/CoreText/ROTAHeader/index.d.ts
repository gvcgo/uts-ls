import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

export class ROTAHeader{
    constructor();
    /**
     * @paramLabel Version
     * @paramLabel Flags
     * @paramLabel NMasters
     * @paramLabel FirstGlyph
     * @paramLabel LastGlyph
     * @paramLabel lookup
     */
    constructor(Version: Swift.Int32, Flags: Swift.UInt16, NMasters: Swift.UInt16, FirstGlyph: Swift.UInt16, LastGlyph: Swift.UInt16, lookup: CoreText.SFNTLookupTable);
}