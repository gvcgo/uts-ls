import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    export namespace Language{
        /**
         * A type that identifies a language by its various components.
         */
        export class Components{
            /**
             * The language code that identifies this language.
             */
            languageCode: Foundation.Locale.LanguageCode
            /**
             * The written script used by this language.
             */
            script: Foundation.Locale.Script
            /**
             * The region used with this language.
             */
            region: Foundation.Locale.Region
            /**
             * Creates a language components instance from a given language code, script, and region.
             * @paramLabel identifier
             */
            constructor(identifier: Swift.String);
            /**
             * Creates a language components instance from a given language code, script, and region.
             * @paramLabel languageCode
             * @paramLabel script
             * @paramLabel region
             */
            constructor(languageCode: Foundation.Locale.LanguageCode, script: Foundation.Locale.Script, region: Foundation.Locale.Region);
            /**
             * Creates a language components instance from a given language code, script, and region.
             * @paramLabel language
             */
            constructor(language: Foundation.Locale.Language);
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
             * Creates a language components instance from a given language code, script, and region.
             * @paramLabel from
             */
            constructor(from: Swift.Decoder);
        }
    }
}