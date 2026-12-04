import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Constants for the tag schemes specified when initializing a linguistic tagger.
 */
export class NSLinguisticTagScheme{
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
     * Classifies tokens according to their broad type:  word, punctuation, or whitespace.
     */
    static tokenType: Foundation.NSLinguisticTagScheme
    /**
     * Classifies tokens according to class:  part of speech, type of punctuation, or whitespace.
     */
    static lexicalClass: Foundation.NSLinguisticTagScheme
    /**
     * Classifies tokens according to whether they are part of a named entity.
     */
    static nameType: Foundation.NSLinguisticTagScheme
    /**
     * Classifies tokens corresponding to names according to 
, and classifies all other tokens according to 
.
     */
    static nameTypeOrLexicalClass: Foundation.NSLinguisticTagScheme
    /**
     * Supplies a stem form of a word token, if known.
     */
    static lemma: Foundation.NSLinguisticTagScheme
    /**
     * Supplies the language for a token, if one can be determined.
     */
    static language: Foundation.NSLinguisticTagScheme
    /**
     * Supplies the script for a token, if one can be determined.
     */
    static script: Foundation.NSLinguisticTagScheme
}