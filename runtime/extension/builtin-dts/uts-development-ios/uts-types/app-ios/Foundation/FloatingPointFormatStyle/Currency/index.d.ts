import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace FloatingPointFormatStyle{
    export class Currency<Value>{
        locale: Foundation.Locale
        currencyCode: Swift.String
        /**
         * @paramLabel code
         * @paramLabel locale
         */
        constructor<Value>(code: Swift.String, locale: Foundation.Locale);
        attributed: Foundation.FloatingPointFormatStyle
        /**
         * @paramLabel _
         */
        grouping<Value>(param1: Foundation.NumberFormatStyleConfiguration.Grouping): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel _
         */
        precision<Value>(param1: Foundation.NumberFormatStyleConfiguration.Precision): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel strategy
         */
        sign<Value>(strategy: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel strategy
         */
        decimalSeparator<Value>(strategy: Foundation.NumberFormatStyleConfiguration.DecimalSeparatorDisplayStrategy): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel rule
         * @paramLabel increment
         */
        rounded<Value>(rule: Swift.FloatingPointRoundingRule, increment: Swift.Double): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel _
         */
        scale<Value>(param1: Swift.Double): Foundation.FloatingPointFormatStyle;
        /**
         * @paramLabel _
         */
        presentation<Value>(param1: Foundation.FloatingPointFormatStyle): Foundation.FloatingPointFormatStyle;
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
        locale<Value>(param1: Foundation.Locale): Foundation.FloatingPointFormatStyle;
        parseStrategy: Foundation.FloatingPointParseStrategy<Foundation.FloatingPointFormatStyle>
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming<Value>(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Value];
    }
}