import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for a cyclic year in a date format style.
             */
            export class CyclicYear{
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
                 * Custom cyclic year format style that portrays a shortened cyclic year.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.CyclicYear
                /**
                 * Custom cyclic year format style that portrays a complete representation of a cyclic year.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.CyclicYear
                /**
                 * Custom cyclic year format style that portrays the shortest representation of a cyclic year.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.CyclicYear
            }
        }
    }
}