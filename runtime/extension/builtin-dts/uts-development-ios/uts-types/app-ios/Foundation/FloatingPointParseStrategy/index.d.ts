import * as Format from 'Format';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class FloatingPointParseStrategy<Format, Format.FormatInput>{
    formatStyle: Format
    lenient: Swift.Bool
    /**
     * @paramLabel into
     */
    hash<Format, Format.FormatInput>(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode<Format, Format.FormatInput>(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor<Format, Format.FormatInput>(from: Swift.Decoder);
    /**
     * @paramLabel _
     */
    parse<Format, Format.FormatInput>(param1: Swift.String): Format.FormatInput;
    /**
     * @paramLabel format
     * @paramLabel lenient
     */
    constructor<Format = Foundation.FloatingPointFormatStyle<Value>, Value>(format: Format, lenient: Swift.Bool);
    /**
     * @paramLabel format
     * @paramLabel lenient
     */
    constructor<Format = Foundation.FloatingPointFormatStyle<Value>.Currency, Value>(format: Format, lenient: Swift.Bool);
    /**
     * @paramLabel format
     * @paramLabel lenient
     */
    constructor<Format = Foundation.FloatingPointFormatStyle<Value>.Percent, Value>(format: Format, lenient: Swift.Bool);
}