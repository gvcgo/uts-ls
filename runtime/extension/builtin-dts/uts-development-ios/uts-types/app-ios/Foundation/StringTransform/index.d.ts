import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Constants representing an ICU string transform.
 */
export class StringTransform{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A constant containing the transliteration of a string from Latin script to Katakana script.
     */
    static latinToKatakana: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Hiragana script.
     */
    static latinToHiragana: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Hangul script.
     */
    static latinToHangul: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Arabic script.
     */
    static latinToArabic: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Hebrew script.
     */
    static latinToHebrew: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Thai script.
     */
    static latinToThai: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Cyrillic script.
     */
    static latinToCyrillic: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Latin script to Greek script. 
     */
    static latinToGreek: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from any script to Latin script.
     */
    static toLatin: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Han script to Latin.
     */
    static mandarinToLatin: Foundation.StringTransform
    /**
     * A constant containing the transliteration of a string from Hiragana script to Katakana script.
     */
    static hiraganaToKatakana: Foundation.StringTransform
    /**
     * A constant containing the transformation of a string from full-width CJK characters to half-width forms.
     */
    static fullwidthToHalfwidth: Foundation.StringTransform
    /**
     * A constant containing the transformation of a string from characters to XML hexadecimal escape codes.
     */
    static toXMLHex: Foundation.StringTransform
    /**
     * An identifier for a transform that converts characters to Unicode names.
     */
    static toUnicodeName: Foundation.StringTransform
    /**
     * A constant containing the transformation of a string by removing combining marks.
     */
    static stripCombiningMarks: Foundation.StringTransform
    /**
     * A constant containing the transformation of a string by removing diacritics.
     */
    static stripDiacritics: Foundation.StringTransform
}