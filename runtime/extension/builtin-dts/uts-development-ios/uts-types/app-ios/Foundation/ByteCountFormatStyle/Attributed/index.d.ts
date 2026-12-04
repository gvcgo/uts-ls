import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace ByteCountFormatStyle{
    export class Attributed{
        style: Foundation.ByteCountFormatStyle.Style
        allowedUnits: Foundation.ByteCountFormatStyle.Units
        spellsOutZero: Swift.Bool
        includesActualByteCount: Swift.Bool
        locale: Foundation.Locale
        /**
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.ByteCountFormatStyle.Attributed;
        /**
         * @paramLabel _
         */
        format(param1: Swift.Int64): Foundation.AttributedString;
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
}