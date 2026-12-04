import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Decimal{
    export namespace FormatStyle{
        export class Percent{
            locale: Foundation.Locale
            /**
             * @paramLabel locale
             */
            constructor(locale: Foundation.Locale);
            attributed: Foundation.Decimal.FormatStyle.Attributed
            /**
             * @paramLabel _
             */
            grouping(param1: Foundation.Decimal.FormatStyle.Percent.Configuration.Grouping): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel _
             */
            precision(param1: Foundation.Decimal.FormatStyle.Percent.Configuration.Precision): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel strategy
             */
            sign(strategy: Foundation.Decimal.FormatStyle.Percent.Configuration.SignDisplayStrategy): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel strategy
             */
            decimalSeparator(strategy: Foundation.Decimal.FormatStyle.Percent.Configuration.DecimalSeparatorDisplayStrategy): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel rule
             * @paramLabel increment
             */
            rounded(rule: Swift.FloatingPointRoundingRule, increment: Swift.Int): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel _
             */
            scale(param1: Swift.Double): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel _
             */
            notation(param1: Foundation.Decimal.FormatStyle.Percent.Configuration.Notation): Foundation.Decimal.FormatStyle.Percent;
            /**
             * @paramLabel _
             */
            format(param1: Foundation.Decimal): Swift.String;
            /**
             * @paramLabel _
             */
            locale(param1: Foundation.Locale): Foundation.Decimal.FormatStyle.Percent;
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
            parseStrategy: Foundation.Decimal.ParseStrategy<Foundation.Decimal.FormatStyle.Percent>
            /**
             * @paramLabel _
             * @paramLabel startingAt
             * @paramLabel in
             */
            consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Decimal];
        }
    }
}