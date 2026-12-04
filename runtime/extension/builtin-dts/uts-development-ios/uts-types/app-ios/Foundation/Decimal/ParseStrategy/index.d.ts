import * as Foundation from 'Foundation';
import * as Format from 'Format';
import * as Swift from 'Swift';

export namespace Decimal{
    export class ParseStrategy<Format>{
        formatStyle: Format
        lenient: Swift.Bool
        /**
         * @paramLabel _
         */
        parse<Format>(param1: Swift.String): Format.FormatInput;
        /**
         * @paramLabel into
         */
        hash<Format>(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode<Format>(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor<Format>(from: Swift.Decoder);
        /**
         * @paramLabel format
         * @paramLabel lenient
         */
        constructor<Format = Foundation.Decimal.FormatStyle>(format: Format, lenient: Swift.Bool);
        /**
         * @paramLabel format
         * @paramLabel lenient
         */
        constructor<Format = Foundation.Decimal.FormatStyle.Percent>(format: Format, lenient: Swift.Bool);
        /**
         * @paramLabel format
         * @paramLabel lenient
         */
        constructor<Format = Foundation.Decimal.FormatStyle.Currency>(format: Format, lenient: Swift.Bool);
    }
}