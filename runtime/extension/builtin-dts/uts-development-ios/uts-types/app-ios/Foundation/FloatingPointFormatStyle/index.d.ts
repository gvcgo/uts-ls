export * from "./Attributed"
export * from "./Currency"
export * from "./Percent"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class FloatingPointFormatStyle<Value>{
    locale: Foundation.Locale
    /**
     * @paramLabel locale
     */
    constructor<Value>(locale: Foundation.Locale);
    attributed: Foundation.FloatingPointFormatStyle
    /**
     * @paramLabel _
     */
    grouping<Value>(param1: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle<Value>;
    /**
     * @paramLabel _
     */
    precision<Value>(param1: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle<Value>;
    /**
     * @paramLabel strategy
     */
    sign<Value>(strategy: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle<Value>;
    /**
     * @paramLabel strategy
     */
    decimalSeparator<Value>(strategy: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle<Value>;
    /**
     * @paramLabel rule
     * @paramLabel increment
     */
    rounded<Value>(rule: Swift.FloatingPointRoundingRule, increment: Swift.Double): Foundation.FloatingPointFormatStyle<Value>;
    /**
     * @paramLabel _
     */
    scale<Value>(param1: Swift.Double): Foundation.FloatingPointFormatStyle<Value>;
    /**
     * @paramLabel _
     */
    notation<Value>(param1: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle<Value>;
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
    locale<Value>(param1: Foundation.Locale): Foundation.FloatingPointFormatStyle<Value>;
    parseStrategy: Foundation.FloatingPointParseStrategy<Foundation.FloatingPointFormatStyle>
    /**
     * @paramLabel _
     * @paramLabel startingAt
     * @paramLabel in
     */
    consuming<Value>(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Value];
}