export * from "./Style"
export * from "./Field"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export class ComponentsFormatStyle{
        style: Foundation.Date.ComponentsFormatStyle.Style
        fields: Swift.Set<Foundation.Date.ComponentsFormatStyle.Field>
        calendar: Foundation.Calendar
        locale: Foundation.Locale
        /**
         * @paramLabel style
         * @paramLabel locale
         * @paramLabel calendar
         * @paramLabel fields
         */
        constructor(style: Foundation.Date.ComponentsFormatStyle.Style, locale: Foundation.Locale, calendar: Foundation.Calendar, fields: Swift.Set<Foundation.Date.ComponentsFormatStyle.Field>);
        /**
         * @paramLabel _
         */
        format(param1: Swift.Range<Foundation.Date>): Swift.String;
        /**
         * @paramLabel _
         */
        calendar(param1: Foundation.Calendar): Foundation.Date.ComponentsFormatStyle;
        /**
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Date.ComponentsFormatStyle;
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