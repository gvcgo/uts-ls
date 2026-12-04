export * from "./Width"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the time zone in a date format style.
             */
            export class TimeZone{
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
                 * Returns the specific, non-location representation of a timezone.
                 * @paramLabel _
                 */
                static specificName(param1: Foundation.Date.FormatStyle.Symbol.TimeZone.Width): Foundation.Date.FormatStyle.Symbol.TimeZone;
                /**
                 * Returns the generic, non-location representation of a timezone.
                 * @paramLabel _
                 */
                static genericName(param1: Foundation.Date.FormatStyle.Symbol.TimeZone.Width): Foundation.Date.FormatStyle.Symbol.TimeZone;
                /**
                 * Creates the ISO 8601 representation of the timezone with hours, minutes, and optional seconds.
                 * @paramLabel _
                 */
                static iso8601(param1: Foundation.Date.FormatStyle.Symbol.TimeZone.Width): Foundation.Date.FormatStyle.Symbol.TimeZone;
                /**
                 * Returns the localized GMT format representation of a timezone.
                 * @paramLabel _
                 */
                static localizedGMT(param1: Foundation.Date.FormatStyle.Symbol.TimeZone.Width): Foundation.Date.FormatStyle.Symbol.TimeZone;
                /**
                 * Returns the timezone identifier.
                 * @paramLabel _
                 */
                static identifier(param1: Foundation.Date.FormatStyle.Symbol.TimeZone.Width): Foundation.Date.FormatStyle.Symbol.TimeZone;
                /**
                 * The exemplar city for a timezone.
                 */
                static exemplarLocation: Foundation.Date.FormatStyle.Symbol.TimeZone
                /**
                 * The generic location representation of a timezone.
                 */
                static genericLocation: Foundation.Date.FormatStyle.Symbol.TimeZone
            }
        }
    }
}