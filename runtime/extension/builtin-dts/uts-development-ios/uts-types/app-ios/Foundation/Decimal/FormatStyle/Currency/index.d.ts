import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Decimal{
    export namespace FormatStyle{
        export class Currency{
            locale: Foundation.Locale
            currencyCode: Swift.String
            /**
             * @paramLabel code
             * @paramLabel locale
             */
            constructor(code: Swift.String, locale: Foundation.Locale);
            attributed: Foundation.Decimal.FormatStyle.Attributed
            /**
             * @paramLabel _
             */
            grouping(param1: Foundation.NumberFormatStyleConfiguration.Grouping): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel _
             */
            precision(param1: Foundation.NumberFormatStyleConfiguration.Precision): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel strategy
             */
            sign(strategy: Foundation.Decimal.FormatStyle.Currency.Configuration.SignDisplayStrategy): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel strategy
             */
            decimalSeparator(strategy: Foundation.NumberFormatStyleConfiguration.DecimalSeparatorDisplayStrategy): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel rule
             * @paramLabel increment
             */
            rounded(rule: Swift.FloatingPointRoundingRule, increment: Swift.Int): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel _
             */
            scale(param1: Swift.Double): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel _
             */
            presentation(param1: Foundation.Decimal.FormatStyle.Currency.Configuration.Presentation): Foundation.Decimal.FormatStyle.Currency;
            /**
             * @paramLabel _
             */
            format(param1: Foundation.Decimal): Swift.String;
            /**
             * @paramLabel _
             */
            locale(param1: Foundation.Locale): Foundation.Decimal.FormatStyle.Currency;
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
            parseStrategy: Foundation.Decimal.ParseStrategy<Foundation.Decimal.FormatStyle.Currency>
            /**
             * @paramLabel _
             * @paramLabel startingAt
             * @paramLabel in
             */
            consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Decimal];
        }
    }
}