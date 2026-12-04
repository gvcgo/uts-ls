export * from "./Attributed"
export * from "./Units"
export * from "./Style"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class ByteCountFormatStyle{
    style: Foundation.ByteCountFormatStyle.Style
    allowedUnits: Foundation.ByteCountFormatStyle.Units
    spellsOutZero: Swift.Bool
    includesActualByteCount: Swift.Bool
    locale: Foundation.Locale
    attributed: Foundation.ByteCountFormatStyle.Attributed
    /**
     * @paramLabel _
     */
    format(param1: Swift.Int64): Swift.String;
    /**
     * @paramLabel _
     */
    locale(param1: Foundation.Locale): Foundation.ByteCountFormatStyle;
    /**
     * @paramLabel style
     * @paramLabel allowedUnits
     * @paramLabel spellsOutZero
     * @paramLabel includesActualByteCount
     * @paramLabel locale
     */
    constructor(style: Foundation.ByteCountFormatStyle.Style, allowedUnits: Foundation.ByteCountFormatStyle.Units, spellsOutZero: Swift.Bool, includesActualByteCount: Swift.Bool, locale: Foundation.Locale);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}