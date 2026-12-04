export * from "./Options"
export * from "./AssetsResult"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * A tagger that analyzes natural language text.
 */
export class NLTagger extends ObjectiveC.NSObject{
    /**
     * Creates a linguistic tagger instance using the specified tag schemes and options.
     * @paramLabel tagSchemes
     */
    constructor(tagSchemes: NaturalLanguage.NLTagScheme[]);
    /**
     * The tag schemes configured for this linguistic tagger. 
     */
    tagSchemes: NaturalLanguage.NLTagScheme[]
    /**
     * The string being analyzed by the linguistic tagger.
     */
    string: Swift.String
    /**
     * Retrieves the tag schemes available for a particular unit (like word or sentence) and language on the current device.
     * @paramLabel for
     * @paramLabel language
     */
    static availableTagSchemes(_for: NaturalLanguage.NLTokenUnit, language: NaturalLanguage.NLLanguage): NaturalLanguage.NLTagScheme[];
    /**
     * The dominant language of the string set for the linguistic tagger.
     */
    dominantLanguage: NaturalLanguage.NLLanguage
    /**
     * Assigns models for a tag scheme.
     * @paramLabel _
     * @paramLabel forTagScheme
     */
    setModels(param1: NaturalLanguage.NLModel[], forTagScheme: NaturalLanguage.NLTagScheme): void;
    /**
     * Returns the models that apply to the given tag scheme.
     * @paramLabel forTagScheme
     */
    models(forTagScheme: NaturalLanguage.NLTagScheme): NaturalLanguage.NLModel[];
    /**
     * Attaches gazetteers to a tag scheme, typically one gazetteer per language or one language-independent gazetteer.
     * @paramLabel _
     * @paramLabel for
     */
    setGazetteers(param1: NaturalLanguage.NLGazetteer[], _for: NaturalLanguage.NLTagScheme): void;
    /**
     * Retrieves the gazetteers attached to a tag scheme.
     * @paramLabel for
     */
    gazetteers(_for: NaturalLanguage.NLTagScheme): NaturalLanguage.NLGazetteer[];
    /**
     * Asks the Natural Language framework to load any missing assets for a tag scheme onto the device for the given language.
     * @paramLabel for
     * @paramLabel tagScheme
     * @paramLabel completionHandler
     */
    static requestAssets(_for: NaturalLanguage.NLLanguage, tagScheme: NaturalLanguage.NLTagScheme, completionHandler: (param0: [NaturalLanguage.NLTagger.AssetsResult, Error])=> void): void;
    /**
     * Asks the Natural Language framework to load any missing assets for a tag scheme onto the device for the given language.
     * @paramLabel for
     * @paramLabel tagScheme
     */
    static requestAssets(_for: NaturalLanguage.NLLanguage, tagScheme: NaturalLanguage.NLTagScheme): NaturalLanguage.NLTagger.AssetsResult;
    /**
     * Creates a linguistic tagger instance using the specified tag schemes and options.
     */
    constructor();
    /**
     * Finds the entire range of all tokens of the specified linguistic unit contained completely or partially within the specified range.
     * @paramLabel at
     * @paramLabel unit
     */
    tokenRange(at: Swift.String.Index, unit: NaturalLanguage.NLTokenUnit): Swift.Range<Swift.String.Index>;
    /**
     * Finds the entire range of all tokens of the specified linguistic unit contained completely or partially within the specified range.
     * @paramLabel for
     * @paramLabel unit
     */
    tokenRange(_for: Swift.Range<Swift.String.Index>, unit: NaturalLanguage.NLTokenUnit): Swift.Range<Swift.String.Index>;
    /**
     * Finds a tag for a given linguistic unit, for a single scheme, at the specified character position.
     * @paramLabel at
     * @paramLabel unit
     * @paramLabel scheme
     */
    tag(at: Swift.String.Index, unit: NaturalLanguage.NLTokenUnit, scheme: NaturalLanguage.NLTagScheme): [NaturalLanguage.NLTag, Swift.Range<Swift.String.Index>];
    /**
     * Finds multiple possible tags for a given linguistic unit, for a single scheme, at the specified character position.
     * @paramLabel at
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel maximumCount
     */
    tagHypotheses(at: Swift.String.Index, unit: NaturalLanguage.NLTokenUnit, scheme: NaturalLanguage.NLTagScheme, maximumCount: Swift.Int): [, Swift.Range<Swift.String.Index>];
    /**
     * Enumerates a block over the tagger’s string, given a range, token unit, and tag scheme.
     * @paramLabel in
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel options
     * @paramLabel using
     */
    enumerateTags(_in: Swift.Range<Swift.String.Index>, unit: NaturalLanguage.NLTokenUnit, scheme: NaturalLanguage.NLTagScheme, options: NaturalLanguage.NLTagger.Options, using: (param0: [NaturalLanguage.NLTag, Swift.Range<Swift.String.Index>])=> Swift.Bool): void;
    /**
     * Finds an array of linguistic tags and token ranges for a given string range and linguistic unit.
     * @paramLabel in
     * @paramLabel unit
     * @paramLabel scheme
     * @paramLabel options
     */
    tags(_in: Swift.Range<Swift.String.Index>, unit: NaturalLanguage.NLTokenUnit, scheme: NaturalLanguage.NLTagScheme, options: NaturalLanguage.NLTagger.Options): [NaturalLanguage.NLTag, Swift.Range<Swift.String.Index>][];
    /**
     * Sets the language for a range of text within the tagger's string.
     * @paramLabel _
     * @paramLabel range
     */
    setLanguage(param1: NaturalLanguage.NLLanguage, range: Swift.Range<Swift.String.Index>): void;
    /**
     * Sets the orthography for the specified range.
     * @paramLabel _
     * @paramLabel range
     */
    setOrthography(param1: Foundation.NSOrthography, range: Swift.Range<Swift.String.Index>): void;
}