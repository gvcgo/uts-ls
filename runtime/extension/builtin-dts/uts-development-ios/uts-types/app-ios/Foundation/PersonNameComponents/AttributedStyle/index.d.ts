import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PersonNameComponents{
    export class AttributedStyle{
        style: Foundation.PersonNameComponents.FormatStyle.Style
        locale: Foundation.Locale
        /**
         * @paramLabel style
         * @paramLabel locale
         */
        constructor(style: Foundation.PersonNameComponents.FormatStyle.Style, locale: Foundation.Locale);
        /**
         * @paramLabel _
         */
        format(param1: Foundation.PersonNameComponents): Foundation.AttributedString;
        /**
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.PersonNameComponents.AttributedStyle;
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