import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Decimal{
    export namespace FormatStyle{
        export class Attributed{
            /**
             * @paramLabel _
             */
            format(param1: Foundation.Decimal): Foundation.AttributedString;
            /**
             * @paramLabel _
             */
            locale(param1: Foundation.Locale): Foundation.Decimal.FormatStyle.Attributed;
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
}