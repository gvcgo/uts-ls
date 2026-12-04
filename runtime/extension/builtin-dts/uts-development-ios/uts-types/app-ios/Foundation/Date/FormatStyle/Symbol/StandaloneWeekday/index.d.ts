import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for a standalone weekday.
             */
            export class StandaloneWeekday{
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
                 * The one-digit representation of a standalone weekday.
                 */
                static oneDigit: Foundation.Date.FormatStyle.Symbol.StandaloneWeekday
                /**
                 * The abbreviated representation of a standalone weekday.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.StandaloneWeekday
                /**
                 * The full representation of a standalone weekday.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.StandaloneWeekday
                /**
                 * The shortest representation of a standalone weekday.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.StandaloneWeekday
                /**
                 * The short representation of a standalone weekday.
                 */
                static short: Foundation.Date.FormatStyle.Symbol.StandaloneWeekday
            }
        }
    }
}