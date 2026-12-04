import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace IntegerFormatStyle{
    export class Currency<Value>{
        locale: Foundation.Locale
        currencyCode: Swift.String
        /**
         * @paramLabel code
         * @paramLabel locale
         */
        constructor<Value>(code: Swift.String, locale: Foundation.Locale);
        attributed: Foundation.IntegerFormatStyle
        /**
         * @paramLabel _
         */
        grouping<Value>(param1: Foundation.NumberFormatStyleConfiguration.Grouping): Foundation.IntegerFormatStyle;
        /**
         * @paramLabel _
         */
        precision<Value>(param1: Foundation.NumberFormatStyleConfiguration.Precision): Foundation.IntegerFormatStyle;
        /**
         * @paramLabel strategy
         */
        sign<Value>(strategy: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle;
        /**
         * @paramLabel strategy
         */
        decimalSeparator<Value>(strategy: Foundation.NumberFormatStyleConfiguration.DecimalSeparatorDisplayStrategy): Foundation.IntegerFormatStyle;
        /**
         * @paramLabel rule
         * @paramLabel increment
         */
        rounded<Value>(rule: Swift.FloatingPointRoundingRule, increment: Swift.Int): Foundation.IntegerFormatStyle;
        /**
         * @paramLabel _
         */
        scale<Value>(param1: Swift.Double): Foundation.IntegerFormatStyle;
        /**
         * @paramLabel _
         */
        presentation<Value>(param1: Foundation.IntegerFormatStyle): Foundation.IntegerFormatStyle;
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
        locale<Value>(param1: Foundation.Locale): Foundation.IntegerFormatStyle;
        parseStrategy: Foundation.IntegerParseStrategy<Foundation.IntegerFormatStyle>
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming<Value>(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Value];
    }
}