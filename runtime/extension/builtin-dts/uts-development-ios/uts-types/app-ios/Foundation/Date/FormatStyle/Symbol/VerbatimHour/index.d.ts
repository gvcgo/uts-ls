export * from "./Clock"
export * from "./HourCycle"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the hour in a date format style.
             */
            export class VerbatimHour{
                /**
                 * Hashes the essential components of this value by feeding them into the given hasher.
                 * @paramLabel into
                 */
                hash(into: Swift.Hasher): void;
                /**
                 * The hash value of the style format.
                 */
                hashValue: Swift.Int
                /**
                 * Creates a custom format style portraying the minimum number of digits that represents the hour.
                 * @paramLabel clock
                 * @paramLabel hourCycle
                 */
                static defaultDigits(clock: Foundation.Date.FormatStyle.Symbol.VerbatimHour.Clock, hourCycle: Foundation.Date.FormatStyle.Symbol.VerbatimHour.HourCycle): Foundation.Date.FormatStyle.Symbol.VerbatimHour;
                /**
                 * Creates a custom format style portraying two digits that represent the hour.
                 * @paramLabel clock
                 * @paramLabel hourCycle
                 */
                static twoDigits(clock: Foundation.Date.FormatStyle.Symbol.VerbatimHour.Clock, hourCycle: Foundation.Date.FormatStyle.Symbol.VerbatimHour.HourCycle): Foundation.Date.FormatStyle.Symbol.VerbatimHour;
            }
        }
    }
}