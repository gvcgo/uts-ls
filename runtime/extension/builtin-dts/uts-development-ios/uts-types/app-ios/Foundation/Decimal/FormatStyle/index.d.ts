export * from "./Attributed"
export * from "./Currency"
export * from "./Percent"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Decimal{
    export class FormatStyle{
        locale: Foundation.Locale
        /**
         * @paramLabel locale
         */
        constructor(locale: Foundation.Locale);
        attributed: Foundation.Decimal.FormatStyle.Attributed
        /**
         * @paramLabel _
         */
        grouping(param1: Foundation.Decimal.FormatStyle.Configuration.Grouping): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel _
         */
        precision(param1: Foundation.Decimal.FormatStyle.Configuration.Precision): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel strategy
         */
        sign(strategy: Foundation.Decimal.FormatStyle.Configuration.SignDisplayStrategy): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel strategy
         */
        decimalSeparator(strategy: Foundation.Decimal.FormatStyle.Configuration.DecimalSeparatorDisplayStrategy): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel rule
         * @paramLabel increment
         */
        rounded(rule: Swift.FloatingPointRoundingRule, increment: Swift.Int): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel _
         */
        scale(param1: Swift.Double): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel _
         */
        notation(param1: Foundation.Decimal.FormatStyle.Configuration.Notation): Foundation.Decimal.FormatStyle;
        /**
         * @paramLabel _
         */
        format(param1: Foundation.Decimal): Swift.String;
        /**
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Decimal.FormatStyle;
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
        parseStrategy: Foundation.Decimal.ParseStrategy<Foundation.Decimal.FormatStyle>
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Decimal];
    }
}