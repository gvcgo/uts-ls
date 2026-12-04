import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

export namespace NLTagger{
    /**
     * Constants for linguistic tagger enumeration specifying which tokens to omit and whether to join names.
     */
    export class Options{
        /**
         * Creates the option with a raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Omit tokens of type 
 (items considered to be words).
         */
        static omitWords: NaturalLanguage.NLTagger.Options
        /**
         * Omit tokens of type 
 (all punctuation).
         */
        static omitPunctuation: NaturalLanguage.NLTagger.Options
        /**
         * Omit tokens of type 
 (whitespace of all sorts).
         */
        static omitWhitespace: NaturalLanguage.NLTagger.Options
        /**
         * Omit tokens of type 
 (non-linguistic items, such as symbols).
         */
        static omitOther: NaturalLanguage.NLTagger.Options
        /**
         * Typically, multiple-word names will be returned as multiple tokens, following the standard tokenization practice of the tagger.
         */
        static joinNames: NaturalLanguage.NLTagger.Options
        /**
         * Contractions will be returned as one token.
         */
        static joinContractions: NaturalLanguage.NLTagger.Options
    }
}