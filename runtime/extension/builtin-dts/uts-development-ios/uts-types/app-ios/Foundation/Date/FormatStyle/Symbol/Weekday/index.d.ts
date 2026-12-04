import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the weekday name in a date format style.
             */
            export class Weekday{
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
                 * A shortened weekday representation.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.Weekday
                /**
                 * The complete weekday representation.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.Weekday
                /**
                 * The shortest weekday representation.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.Weekday
                /**
                 * The short weekday representation.
                 */
                static short: Foundation.Date.FormatStyle.Symbol.Weekday
                /**
                 * The one-digit representation of a weekday.
                 */
                static oneDigit: Foundation.Date.FormatStyle.Symbol.Weekday
                /**
                 * The two-digit representation of a standalone weekday, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Weekday
            }
        }
    }
}