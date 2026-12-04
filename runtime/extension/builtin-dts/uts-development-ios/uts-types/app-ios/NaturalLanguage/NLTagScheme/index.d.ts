import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * Constants for the tag schemes specified when initializing a linguistic tagger.
 */
export class NLTagScheme{
    /**
     * Creates a tag scheme with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a tag scheme with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A scheme that classifies tokens according to their broad type: word, punctuation, or whitespace.
     */
    static tokenType: NaturalLanguage.NLTagScheme
    /**
     * A scheme that classifies tokens according to class: part of speech, type of punctuation, or whitespace.
     */
    static lexicalClass: NaturalLanguage.NLTagScheme
    /**
     * A scheme that classifies tokens according to whether they are part of a named entity.
     */
    static nameType: NaturalLanguage.NLTagScheme
    /**
     * A scheme that classifies tokens corresponding to names according to 
, and classifies all other tokens according to 
.
     */
    static nameTypeOrLexicalClass: NaturalLanguage.NLTagScheme
    /**
     * A scheme that supplies a stem form of a word token, if known.
     */
    static lemma: NaturalLanguage.NLTagScheme
    /**
     * A scheme that supplies the language for a token, if it can determine one.
     */
    static language: NaturalLanguage.NLTagScheme
    /**
     * A scheme that supplies the script for a token, if it can determine one.
     */
    static script: NaturalLanguage.NLTagScheme
    /**
     * A scheme that scores text as positive, negative, or neutral based on its sentiment polarity.
     */
    static sentimentScore: NaturalLanguage.NLTagScheme
}