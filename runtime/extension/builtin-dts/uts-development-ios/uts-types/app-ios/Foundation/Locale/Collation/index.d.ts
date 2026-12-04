import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * A type that represents the string sort order used by the locale.
     */
    export class Collation{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
        /**
         * The collation’s BCP 47 identifier.
         */
        identifier: Swift.String
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * A collation used for string search.
         */
        static searchRules: Foundation.Locale.Collation
        /**
         * A collation that provides the default ordering for each language.
         */
        static standard: Foundation.Locale.Collation
        static availableCollations: Foundation.Locale.Collation[]
        /**
         * @paramLabel for
         */
        static availableCollations(_for: Foundation.Locale.Language): Foundation.Locale.Collation[];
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
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}