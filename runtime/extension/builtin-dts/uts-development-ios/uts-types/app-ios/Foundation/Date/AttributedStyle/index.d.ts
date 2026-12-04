import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    /**
     * A structure that creates a locale-appropriate attributed string representation of a date instance.
     */
    export class AttributedStyle{
        /**
         * Creates a locale-aware attributed string representation from a date value.
         * @paramLabel _
         */
        format(param1: Foundation.Date): Foundation.AttributedString;
        /**
         * Modifies the date attributed style to use the specified locale.
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Date.AttributedStyle;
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