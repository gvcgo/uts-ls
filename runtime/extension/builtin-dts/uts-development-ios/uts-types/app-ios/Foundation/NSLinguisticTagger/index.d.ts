export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Analyze natural language text to tag part of speech and lexical class, identify names, perform lemmatization, and determine the language and script.
 */
export class NSLinguisticTagger extends ObjectiveC.NSObject{
    /**
     * Creates a linguistic tagger instance using the specified tag schemes and options.
     * @paramLabel tagSchemes
     * @paramLabel options
     */
    constructor(tagSchemes: Foundation.NSLinguisticTagScheme[], options: Swift.Int);
    /**
     * Returns the tag schemes configured for this linguistic tagger. For possible values, see 
.
     */
    tagSchemes: Foundation.NSLinguisticTagScheme[]
    /**
     * The string being analyzed by the linguistic tagger.
     */
    string: Swift.String
    /**
     * Returns the tag schemes available for a particular language on the current device. 
     * @paramLabel for
     * @paramLabel language
     */
    static availableTagSchemes(_for: Foundation.NSLinguisticTaggerUnit, language: Swift.String): Foundation.NSLinguisticTagScheme[];
    /**
     * Returns the tag schemes available for a particular language on the current device. 
     * @paramLabel forLanguage
     */
    static availableTagSchemes(forLanguage: Swift.String): Foundation.NSLinguisticTagScheme[];
    /**
     * Sets the orthography for the specified range.
     * @paramLabel _
     * @paramLabel range
     */
    setOrthography(param1: Foundation.NSOrthography, range: Foundation._NSRange): void;
    /**
     * Returns the orthography at the index and also returns the effective range.
     * @paramLabel at
     * @paramLabel effectiveRange
     */
    orthography(at: Swift.Int, effectiveRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Foundation.NSOrthography;
    /**
     * Notifies the linguistic tagger that the string (if mutable) has changed as specified by the parameters.
     * @paramLabel in
     * @paramLabel changeInLength
     */
    stringEdited(_in: Foundation._NSRange, changeInLength: Swift.Int): void;
    /**
     * Returns the range of the linguistic unit containing the specified character index. 
     * @paramLabel at
     * @paramLabel unit
     */
    tokenRange(at: Swift.Int, unit: Foundation.NSLinguisticTaggerUnit): Foundation._NSRange;
    /**
     * Returns the range of a sentence containing the specified range.
     * @paramLabel for
     */
    sentenceRange(_for: Foundation._NSRange): Foundation._NSRange;
    /**
     * Enumerates over a given string and calls the specified block for each tag.
     * @paramLabel in
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel using
     */
    enumerateTags(_in: Foundation._NSRange, unit: Foundation.NSLinguisticTaggerUnit, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, using: (param0: [Foundation.NSLinguisticTag, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns a tag for a single scheme, for a given linguistic unit, at the specified character position in a string.
     * @paramLabel at
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel tokenRange
     */
    tag(at: Swift.Int, unit: Foundation.NSLinguisticTaggerUnit, scheme: Foundation.NSLinguisticTagScheme, tokenRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Foundation.NSLinguisticTag;
    /**
     * Returns an array of linguistic tags and token ranges for a given string and linguistic unit.
     * @paramLabel in
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel tokenRanges
     */
    tags(_in: Foundation._NSRange, unit: Foundation.NSLinguisticTaggerUnit, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, tokenRanges: Swift.AutoreleasingUnsafeMutablePointer): Foundation.NSLinguisticTag[];
    /**
     * Enumerates over a given string and calls the specified block for each tag.
     * @paramLabel in
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel using
     */
    enumerateTags(_in: Foundation._NSRange, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, using: (param0: [Foundation.NSLinguisticTag, Foundation._NSRange, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns a tag for a single scheme, for a given linguistic unit, at the specified character position in a string.
     * @paramLabel at
     * @paramLabel scheme
     * @paramLabel tokenRange
     * @paramLabel sentenceRange
     */
    tag(at: Swift.Int, scheme: Foundation.NSLinguisticTagScheme, tokenRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, sentenceRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Foundation.NSLinguisticTag;
    /**
     * Returns an array of linguistic tags and token ranges for a given string and linguistic unit.
     * @paramLabel in
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel tokenRanges
     */
    tags(_in: Foundation._NSRange, scheme: Swift.String, options: Foundation.NSLinguisticTagger.Options, tokenRanges: Swift.AutoreleasingUnsafeMutablePointer): Swift.String[];
    /**
     * Returns the dominant language of the string set for the linguistic tagger.
     */
    dominantLanguage: Swift.String
    /**
     * Returns the dominant language for the specified string.
     * @paramLabel for
     */
    static dominantLanguage(_for: Swift.String): Swift.String;
    /**
     * Returns a tag for a single scheme, for a given linguistic unit, at the specified character position in a string.
     * @paramLabel for
     * @paramLabel at
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel orthography
     * @paramLabel tokenRange
     */
    static tag(_for: Swift.String, at: Swift.Int, unit: Foundation.NSLinguisticTaggerUnit, scheme: Foundation.NSLinguisticTagScheme, orthography: Foundation.NSOrthography, tokenRange: Swift.UnsafeMutablePointer<Foundation._NSRange>): Foundation.NSLinguisticTag;
    /**
     * Returns an array of linguistic tags and token ranges for a given string and linguistic unit.
     * @paramLabel for
     * @paramLabel range
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel orthography
     * @paramLabel tokenRanges
     */
    static tags(_for: Swift.String, range: Foundation._NSRange, unit: Foundation.NSLinguisticTaggerUnit, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, orthography: Foundation.NSOrthography, tokenRanges: Swift.AutoreleasingUnsafeMutablePointer): Foundation.NSLinguisticTag[];
    /**
     * Enumerates over a given string and calls the specified block for each tag.
     * @paramLabel for
     * @paramLabel range
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel orthography
     * @paramLabel using
     */
    static enumerateTags(_for: Swift.String, range: Foundation._NSRange, unit: Foundation.NSLinguisticTaggerUnit, scheme: Foundation.NSLinguisticTagScheme, options: Foundation.NSLinguisticTagger.Options, orthography: Foundation.NSOrthography, using: (param0: [Foundation.NSLinguisticTag, Foundation._NSRange, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns an array of possible tags for the given scheme at the specified range, supplying matching scores.
     * @paramLabel at
     * @paramLabel scheme
     * @paramLabel tokenRange
     * @paramLabel sentenceRange
     * @paramLabel scores
     */
    possibleTags(at: Swift.Int, scheme: Swift.String, tokenRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, sentenceRange: Swift.UnsafeMutablePointer<Foundation._NSRange>, scores: Swift.AutoreleasingUnsafeMutablePointer): Swift.String[];
    /**
     * Creates a linguistic tagger instance using the specified tag schemes and options.
     */
    constructor();
}