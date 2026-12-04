import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * The written script used with a given language.
     */
    export class Script{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
        identifier: Swift.String
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        isISOScript: Swift.Bool
        static unknown: Foundation.Locale.Script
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
        static adlam: Foundation.Locale.Script
        static arabic: Foundation.Locale.Script
        static arabicNastaliq: Foundation.Locale.Script
        static armenian: Foundation.Locale.Script
        static bangla: Foundation.Locale.Script
        static cherokee: Foundation.Locale.Script
        static cyrillic: Foundation.Locale.Script
        static devanagari: Foundation.Locale.Script
        static ethiopic: Foundation.Locale.Script
        static georgian: Foundation.Locale.Script
        static greek: Foundation.Locale.Script
        static gujarati: Foundation.Locale.Script
        static gurmukhi: Foundation.Locale.Script
        static hanifiRohingya: Foundation.Locale.Script
        static hanSimplified: Foundation.Locale.Script
        static hanTraditional: Foundation.Locale.Script
        static hebrew: Foundation.Locale.Script
        static hiragana: Foundation.Locale.Script
        static japanese: Foundation.Locale.Script
        static kannada: Foundation.Locale.Script
        static katakana: Foundation.Locale.Script
        static khmer: Foundation.Locale.Script
        static korean: Foundation.Locale.Script
        static lao: Foundation.Locale.Script
        static latin: Foundation.Locale.Script
        static malayalam: Foundation.Locale.Script
        static meiteiMayek: Foundation.Locale.Script
        static myanmar: Foundation.Locale.Script
        static odia: Foundation.Locale.Script
        static olChiki: Foundation.Locale.Script
        static sinhala: Foundation.Locale.Script
        static syriac: Foundation.Locale.Script
        static tamil: Foundation.Locale.Script
        static telugu: Foundation.Locale.Script
        static thaana: Foundation.Locale.Script
        static thai: Foundation.Locale.Script
        static tibetan: Foundation.Locale.Script
    }
}