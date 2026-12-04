export * from "./Attributed"
export * from "./Currency"
export * from "./Percent"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class IntegerFormatStyle<Value>{
    locale: Foundation.Locale
    /**
     * @paramLabel locale
     */
    constructor<Value>(locale: Foundation.Locale);
    attributed: Foundation.IntegerFormatStyle
    /**
     * @paramLabel _
     */
    grouping<Value>(param1: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel _
     */
    precision<Value>(param1: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel strategy
     */
    sign<Value>(strategy: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel strategy
     */
    decimalSeparator<Value>(strategy: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel rule
     * @paramLabel increment
     */
    rounded<Value>(rule: Swift.FloatingPointRoundingRule, increment: Swift.Int): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel _
     */
    scale<Value>(param1: Swift.Double): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel _
     */
    notation<Value>(param1: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle<Value>;
    /**
     * @paramLabel into
     */
    hash<Value>(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode<Value>(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor<Value>(from: Swift.Decoder);
    /**
     * @paramLabel _
     */
    format<Value>(param1: Value): Swift.String;
    /**
     * @paramLabel _
     */
    locale<Value>(param1: Foundation.Locale): Foundation.IntegerFormatStyle<Value>;
    parseStrategy: Foundation.IntegerParseStrategy<Foundation.IntegerFormatStyle>
    /**
     * @paramLabel _
     * @paramLabel startingAt
     * @paramLabel in
     */
    consuming<Value>(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Value];
}