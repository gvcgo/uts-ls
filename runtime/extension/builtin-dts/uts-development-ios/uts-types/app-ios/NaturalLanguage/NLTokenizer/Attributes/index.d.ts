import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

export namespace NLTokenizer{
    /**
     * Hints about the contents of the string for the tokenizer.
     */
    export class Attributes{
        /**
         * Creates an attribute with given value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * The string contains numbers.
         */
        static numeric: NaturalLanguage.NLTokenizer.Attributes
        /**
         * The string contains symbols.
         */
        static symbolic: NaturalLanguage.NLTokenizer.Attributes
        /**
         * The string contains emoji.
         */
        static emoji: NaturalLanguage.NLTokenizer.Attributes
    }
}