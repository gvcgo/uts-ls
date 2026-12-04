export * from "./IdentifierType"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * An alphabetical code associated with a language.
     */
    export class LanguageCode{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * The identifier used to create the language code.
         */
        identifier: Swift.String
        /**
         * @paramLabel _
         */
        identifier(param1: Foundation.Locale.LanguageCode.IdentifierType): Swift.String;
        /**
         * A Boolean value that indicates whether this language code is in the list of ISO-defined languages.
         */
        isISOLanguage: Swift.Bool
        /**
         * Returns an array of ISO-defined language codes.
         */
        static isoLanguageCodes: Foundation.Locale.LanguageCode[]
        static unidentified: Foundation.Locale.LanguageCode
        static uncoded: Foundation.Locale.LanguageCode
        static multiple: Foundation.Locale.LanguageCode
        static unavailable: Foundation.Locale.LanguageCode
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
        static ainu: Foundation.Locale.LanguageCode
        static albanian: Foundation.Locale.LanguageCode
        static amharic: Foundation.Locale.LanguageCode
        static apacheWestern: Foundation.Locale.LanguageCode
        static arabic: Foundation.Locale.LanguageCode
        static armenian: Foundation.Locale.LanguageCode
        static assamese: Foundation.Locale.LanguageCode
        static assyrian: Foundation.Locale.LanguageCode
        static azerbaijani: Foundation.Locale.LanguageCode
        static bangla: Foundation.Locale.LanguageCode
        static belarusian: Foundation.Locale.LanguageCode
        static bodo: Foundation.Locale.LanguageCode
        static bulgarian: Foundation.Locale.LanguageCode
        static burmese: Foundation.Locale.LanguageCode
        static cantonese: Foundation.Locale.LanguageCode
        static catalan: Foundation.Locale.LanguageCode
        static cherokee: Foundation.Locale.LanguageCode
        static chinese: Foundation.Locale.LanguageCode
        static croatian: Foundation.Locale.LanguageCode
        static czech: Foundation.Locale.LanguageCode
        static danish: Foundation.Locale.LanguageCode
        static dhivehi: Foundation.Locale.LanguageCode
        static dogri: Foundation.Locale.LanguageCode
        static dutch: Foundation.Locale.LanguageCode
        static dzongkha: Foundation.Locale.LanguageCode
        static english: Foundation.Locale.LanguageCode
        static estonian: Foundation.Locale.LanguageCode
        static faroese: Foundation.Locale.LanguageCode
        static finnish: Foundation.Locale.LanguageCode
        static french: Foundation.Locale.LanguageCode
        static fula: Foundation.Locale.LanguageCode
        static georgian: Foundation.Locale.LanguageCode
        static german: Foundation.Locale.LanguageCode
        static greek: Foundation.Locale.LanguageCode
        static gujarati: Foundation.Locale.LanguageCode
        static hawaiian: Foundation.Locale.LanguageCode
        static hebrew: Foundation.Locale.LanguageCode
        static hindi: Foundation.Locale.LanguageCode
        static hungarian: Foundation.Locale.LanguageCode
        static icelandic: Foundation.Locale.LanguageCode
        static igbo: Foundation.Locale.LanguageCode
        static indonesian: Foundation.Locale.LanguageCode
        static irish: Foundation.Locale.LanguageCode
        static italian: Foundation.Locale.LanguageCode
        static japanese: Foundation.Locale.LanguageCode
        static kannada: Foundation.Locale.LanguageCode
        static kashmiri: Foundation.Locale.LanguageCode
        static kazakh: Foundation.Locale.LanguageCode
        static khmer: Foundation.Locale.LanguageCode
        static konkani: Foundation.Locale.LanguageCode
        static korean: Foundation.Locale.LanguageCode
        static kurdish: Foundation.Locale.LanguageCode
        static kurdishSorani: Foundation.Locale.LanguageCode
        static kyrgyz: Foundation.Locale.LanguageCode
        static lao: Foundation.Locale.LanguageCode
        static latvian: Foundation.Locale.LanguageCode
        static lithuanian: Foundation.Locale.LanguageCode
        static macedonian: Foundation.Locale.LanguageCode
        static maithili: Foundation.Locale.LanguageCode
        static malay: Foundation.Locale.LanguageCode
        static malayalam: Foundation.Locale.LanguageCode
        static maltese: Foundation.Locale.LanguageCode
        static manipuri: Foundation.Locale.LanguageCode
        static māori: Foundation.Locale.LanguageCode
        static marathi: Foundation.Locale.LanguageCode
        static mongolian: Foundation.Locale.LanguageCode
        static navajo: Foundation.Locale.LanguageCode
        static nepali: Foundation.Locale.LanguageCode
        static norwegian: Foundation.Locale.LanguageCode
        static norwegianBokmål: Foundation.Locale.LanguageCode
        static norwegianNynorsk: Foundation.Locale.LanguageCode
        static odia: Foundation.Locale.LanguageCode
        static pashto: Foundation.Locale.LanguageCode
        static persian: Foundation.Locale.LanguageCode
        static polish: Foundation.Locale.LanguageCode
        static portuguese: Foundation.Locale.LanguageCode
        static punjabi: Foundation.Locale.LanguageCode
        static rohingya: Foundation.Locale.LanguageCode
        static romanian: Foundation.Locale.LanguageCode
        static russian: Foundation.Locale.LanguageCode
        static samoan: Foundation.Locale.LanguageCode
        static sanskrit: Foundation.Locale.LanguageCode
        static santali: Foundation.Locale.LanguageCode
        static serbian: Foundation.Locale.LanguageCode
        static sindhi: Foundation.Locale.LanguageCode
        static sinhala: Foundation.Locale.LanguageCode
        static slovak: Foundation.Locale.LanguageCode
        static slovenian: Foundation.Locale.LanguageCode
        static spanish: Foundation.Locale.LanguageCode
        static swahili: Foundation.Locale.LanguageCode
        static swedish: Foundation.Locale.LanguageCode
        static tagalog: Foundation.Locale.LanguageCode
        static tajik: Foundation.Locale.LanguageCode
        static tamil: Foundation.Locale.LanguageCode
        static telugu: Foundation.Locale.LanguageCode
        static thai: Foundation.Locale.LanguageCode
        static tibetan: Foundation.Locale.LanguageCode
        static tongan: Foundation.Locale.LanguageCode
        static turkish: Foundation.Locale.LanguageCode
        static turkmen: Foundation.Locale.LanguageCode
        static ukrainian: Foundation.Locale.LanguageCode
        static urdu: Foundation.Locale.LanguageCode
        static uyghur: Foundation.Locale.LanguageCode
        static uzbek: Foundation.Locale.LanguageCode
        static vietnamese: Foundation.Locale.LanguageCode
        static welsh: Foundation.Locale.LanguageCode
        static yiddish: Foundation.Locale.LanguageCode
    }
}