import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for a standalone quarter.
             */
            export class StandaloneQuarter{
                /**
                 * Hashes the essential components of the value by feeding them into the given hasher.
                 * @paramLabel into
                 */
                hash(into: Swift.Hasher): void;
                /**
                 * The hash value of the style format.
                 */
                hashValue: Swift.Int
                /**
                 * The one-digit representation of a standalone quarter.
                 */
                static oneDigit: Foundation.Date.FormatStyle.Symbol.StandaloneQuarter
                /**
                 * The two-digit representation of a standalone quarter.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.StandaloneQuarter
                /**
                 * The abbreviated representation of a standalone quarter.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.StandaloneQuarter
                /**
                 * The full representation of a standalone quarter.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.StandaloneQuarter
                /**
                 * The shortest representation of a standalone quarter.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.StandaloneQuarter
            }
        }
    }
}