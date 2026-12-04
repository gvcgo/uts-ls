export * from "./Components"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * A type that represents a language, as used in a locale.
     */
    export class Language{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel components
         */
        constructor(components: Foundation.Locale.Language.Components);
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel languageCode
         * @paramLabel script
         * @paramLabel region
         */
        constructor(languageCode: Foundation.Locale.LanguageCode, script: Foundation.Locale.Script, region: Foundation.Locale.Region);
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel identifier
         */
        constructor(identifier: Swift.String);
        lineLayoutDirection: Foundation.NSLocale.LanguageDirection
        /**
         * The ordering of characters within a line.
         */
        characterDirection: Foundation.NSLocale.LanguageDirection
        /**
         * The parent language of this language, if available.
         */
        parent: Foundation.Locale.Language
        /**
         * Returns a Boolean value that indicates if the given language shares a common parent with this language.
         * @paramLabel with
         */
        hasCommonParent(_with: Foundation.Locale.Language): Swift.Bool;
        /**
         * Returns a Boolean value that indicates whether this language and another language are equivalent after expanding missing components.
         * @paramLabel to
         */
        isEquivalent(to: Foundation.Locale.Language): Swift.Bool;
        minimalIdentifier: Swift.String
        maximalIdentifier: Swift.String
        /**
         * The language code that identifies the language.
         */
        languageCode: Foundation.Locale.LanguageCode
        /**
         * The written script of the language.
         */
        script: Foundation.Locale.Script
        /**
         * The region used with the language.
         */
        region: Foundation.Locale.Region
        /**
         * An array of the system’s supported languages.
         */
        static systemLanguages: Foundation.Locale.Language[]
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