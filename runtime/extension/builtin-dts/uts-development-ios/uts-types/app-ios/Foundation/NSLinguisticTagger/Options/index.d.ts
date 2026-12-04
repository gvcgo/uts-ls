import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSLinguisticTagger{
    /**
     * Constants for linguistic tagger enumeration specifying which tokens to omit and whether to join names. 
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Omit tokens of type 
 (items considered to be words).
         */
        static omitWords: Foundation.NSLinguisticTagger.Options
        /**
         * Omit tokens of type 
 (all punctuation).
         */
        static omitPunctuation: Foundation.NSLinguisticTagger.Options
        /**
         * Omit tokens of type 
 (whitespace of all sorts).
         */
        static omitWhitespace: Foundation.NSLinguisticTagger.Options
        /**
         * Omit tokens of type 
 (non-linguistic items, such as symbols).
         */
        static omitOther: Foundation.NSLinguisticTagger.Options
        /**
         * Typically, multiple-word names will be returned as multiple tokens, following the standard tokenization practice of the tagger.  If this option is set, then multiple-word names will be joined together and returned as a single token.
         */
        static joinNames: Foundation.NSLinguisticTagger.Options
    }
}