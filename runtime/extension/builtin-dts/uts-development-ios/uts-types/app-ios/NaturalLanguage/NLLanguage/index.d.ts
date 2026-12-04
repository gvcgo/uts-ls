import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * The languages that the Natural Language framework supports.
 */
export class NLLanguage{
    /**
     * Creates a language tag with the given string as its raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a language tag with the given string as its raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The unique identifier string for a language the Natural Language framework doesn’t recognize.
     */
    static undetermined: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Amharic language.
     */
    static amharic: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Arabic language.
     */
    static arabic: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Armenian language.
     */
    static armenian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Bengali language.
     */
    static bengali: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Bulgarian language.
     */
    static bulgarian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Burmese language.
     */
    static burmese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Catalan language.
     */
    static catalan: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Cherokee language.
     */
    static cherokee: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Croatian language.
     */
    static croatian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Czech language.
     */
    static czech: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Danish language.
     */
    static danish: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Dutch language.
     */
    static dutch: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the English language.
     */
    static english: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Finnish language.
     */
    static finnish: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the French language.
     */
    static french: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Georgian language.
     */
    static georgian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the German language.
     */
    static german: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Greek language.
     */
    static greek: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Gujarati language.
     */
    static gujarati: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Hebrew language.
     */
    static hebrew: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Hindi language.
     */
    static hindi: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Hungarian language.
     */
    static hungarian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Icelandic language.
     */
    static icelandic: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Indonesian language.
     */
    static indonesian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Italian language.
     */
    static italian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Japanese language.
     */
    static japanese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Kannada language.
     */
    static kannada: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Khmer language.
     */
    static khmer: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Korean language.
     */
    static korean: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Lao language.
     */
    static lao: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Malay language.
     */
    static malay: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Malayalam language.
     */
    static malayalam: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Marathi language.
     */
    static marathi: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Mongolian language.
     */
    static mongolian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Norwegian language.
     */
    static norwegian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Oriya language.
     */
    static oriya: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Persian language.
     */
    static persian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Polish language.
     */
    static polish: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Portuguese language.
     */
    static portuguese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Punjabi language.
     */
    static punjabi: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Romanian language.
     */
    static romanian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Russian language.
     */
    static russian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Simplified Chinese language.
     */
    static simplifiedChinese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Sinhalese language.
     */
    static sinhalese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Slovak language.
     */
    static slovak: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Spanish language.
     */
    static spanish: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Swedish language.
     */
    static swedish: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Tamil language.
     */
    static tamil: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Telugu language.
     */
    static telugu: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Thai language.
     */
    static thai: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Tibetan language.
     */
    static tibetan: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Traditional Chinese language.
     */
    static traditionalChinese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Turkish language.
     */
    static turkish: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Ukrainian language.
     */
    static ukrainian: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Urdu language.
     */
    static urdu: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Vietnamese language.
     */
    static vietnamese: NaturalLanguage.NLLanguage
    /**
     * The unique identifier string for the Kazakh language.
     */
    static kazakh: NaturalLanguage.NLLanguage
}