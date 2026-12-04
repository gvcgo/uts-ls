export * from "./AMPMStyle"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the hour in a date format style.
             */
            export class Hour{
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
                 * Custom format style portraying the minimum number of digits that represents the hour and locale-dependent day period formats.
                 * @paramLabel amPM
                 */
                static defaultDigits(amPM: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle): Foundation.Date.FormatStyle.Symbol.Hour;
                /**
                 * Custom format style portraying two digits that represent the hour and locale-dependent day period formats.
                 * @paramLabel amPM
                 */
                static twoDigits(amPM: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle): Foundation.Date.FormatStyle.Symbol.Hour;
                /**
                 * Custom format style portraying the minimum number of digits that represents the hour and locale-dependent conversational day period formats.
                 * @paramLabel amPM
                 */
                static conversationalDefaultDigits(amPM: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle): Foundation.Date.FormatStyle.Symbol.Hour;
                /**
                 * Custom format style portraying two digits that represent the hour and locale-dependent conversational day period formats.
                 * @paramLabel amPM
                 */
                static conversationalTwoDigits(amPM: Foundation.Date.FormatStyle.Symbol.Hour.AMPMStyle): Foundation.Date.FormatStyle.Symbol.Hour;
                /**
                 * Custom format style portraying the minimum number of digits that represents the numeric hour.
                 */
                static defaultDigitsNoAMPM: Foundation.Date.FormatStyle.Symbol.Hour
                /**
                 * Custom format style portraying the numeric hour using two digits.
                 */
                static twoDigitsNoAMPM: Foundation.Date.FormatStyle.Symbol.Hour
            }
        }
    }
}