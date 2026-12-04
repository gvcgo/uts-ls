export * from "./CustomPronoun"
export * from "./GrammaticalNumber"
export * from "./PartOfSpeech"
export * from "./GrammaticalGender"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A description of the grammatical properties of a string.
 */
export class Morphology{
    /**
     * Creates a new instance by decoding from the given decoder.
     */
    constructor();
    /**
     * The grammatical gender used for inflecting strings with this morphology.
     */
    grammaticalGender: Foundation.Morphology.GrammaticalGender
    /**
     * The grammatical part of speech used for inflecting strings with this morphology.
     */
    partOfSpeech: Foundation.Morphology.PartOfSpeech
    /**
     * The grammatical number used for inflecting strings with this morphology.
     */
    number: Foundation.Morphology.GrammaticalNumber
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Returns any custom pronoun behavior this morphology applies to the given language.
     * @paramLabel forLanguage
     */
    customPronoun(forLanguage: Swift.String): Foundation.Morphology.CustomPronoun;
    /**
     * Sets a custom pronoun behavior for this morphology to apply to the given language.
     * @paramLabel _
     * @paramLabel forLanguage
     */
    setCustomPronoun(param1: Foundation.Morphology.CustomPronoun, forLanguage: Swift.String): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * A Boolean value that indicates whether this instance specifies no particular grammar.
     */
    isUnspecified: Swift.Bool
    /**
     * The addressing preferences of the current user.
     */
    static user: Foundation.Morphology
}