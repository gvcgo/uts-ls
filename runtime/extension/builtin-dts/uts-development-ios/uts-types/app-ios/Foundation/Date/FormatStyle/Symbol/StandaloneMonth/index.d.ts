import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for a standalone month.
             */
            export class StandaloneMonth{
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
                 * The custom month format style that shows the minimum number of digits to represent a standalone month.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.StandaloneMonth
                /**
                 * The two-digit representation of a standalone month.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.StandaloneMonth
                /**
                 * The abbreviated representation of a standalone month.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.StandaloneMonth
                /**
                 * The full representation of a standalone month.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.StandaloneMonth
                /**
                 * The shortest representation of a standalone month.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.StandaloneMonth
            }
        }
    }
}