export * from "./Style"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PersonNameComponents{
    /**
     * A type used to format a person’s name with a style appropriate for the given locale.
     */
    export class FormatStyle{
        /**
         * Specifies the style of the formatted result.
         */
        style: Foundation.PersonNameComponents.FormatStyle.Style
        /**
         * The locale to use when formatting the person name components.
         */
        locale: Foundation.Locale
        /**
         * The style used to create a locale-aware attributed string representation of an instance of person name components.
         */
        attributed: Foundation.PersonNameComponents.AttributedStyle
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel style
         * @paramLabel locale
         */
        constructor(style: Foundation.PersonNameComponents.FormatStyle.Style, locale: Foundation.Locale);
        /**
         * Modifies the person name components format style to use the specified locale.
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.PersonNameComponents.FormatStyle;
        /**
         * Creates a string representation from a person name components value.
         * @paramLabel _
         */
        format(param1: Foundation.PersonNameComponents): Swift.String;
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
        /**
         * The strategy used to parse a string into person name components.
         */
        parseStrategy: Foundation.PersonNameComponents.ParseStrategy
    }
}