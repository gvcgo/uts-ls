export * from "./Presentation"
export * from "./UnitsStyle"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    /**
     * A format style that forms locale-aware string representations of a relative date or time.
     */
    export class RelativeFormatStyle{
        /**
         * Specifies the style to use when describing a relative date, such as “1 day ago” or “yesterday”.
         */
        presentation: Foundation.Date.RelativeFormatStyle.Presentation
        /**
         * The style to use when formatting the quantity or the name of the unit, such as “1 day ago” or “one day ago”.
         */
        unitsStyle: Foundation.Date.RelativeFormatStyle.UnitsStyle
        /**
         * The capitalization context to use when formatting the relative dates.
         */
        capitalizationContext: Foundation.FormatStyleCapitalizationContext
        /**
         * The locale to use when formatting the relative date.
         */
        locale: Foundation.Locale
        /**
         * The calendar to use when formatting relative dates.
         */
        calendar: Foundation.Calendar
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel presentation
         * @paramLabel unitsStyle
         * @paramLabel locale
         * @paramLabel calendar
         * @paramLabel capitalizationContext
         */
        constructor(presentation: Foundation.Date.RelativeFormatStyle.Presentation, unitsStyle: Foundation.Date.RelativeFormatStyle.UnitsStyle, locale: Foundation.Locale, calendar: Foundation.Calendar, capitalizationContext: Foundation.FormatStyleCapitalizationContext);
        /**
         * Creates a locale-aware string representation from a relative date value.
         * @paramLabel _
         */
        format(param1: Foundation.Date): Swift.String;
        /**
         * Modifies the relative date format style to use the specified locale.
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Date.RelativeFormatStyle;
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * The hash value of the style format.
         */
        hashValue: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}