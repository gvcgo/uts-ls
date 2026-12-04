export * from "./Attributes"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * A tokenizer that segments natural language text into semantic units.
 */
export class NLTokenizer extends ObjectiveC.NSObject{
    /**
     * Creates a tokenizer with the specified unit.
     * @paramLabel unit
     */
    constructor(unit: NaturalLanguage.NLTokenUnit);
    /**
     * The linguistic unit that this tokenizer uses.
     */
    unit: NaturalLanguage.NLTokenUnit
    /**
     * The text to be tokenized.
     */
    string: Swift.String
    /**
     * Sets the language of the text to be tokenized.
     * @paramLabel _
     */
    setLanguage(param1: NaturalLanguage.NLLanguage): void;
    /**
     * Creates a tokenizer with the specified unit.
     */
    constructor();
    /**
     * Finds the entire range of all tokens contained completely or partially within the specified range.
     * @paramLabel at
     */
    tokenRange(at: Swift.String.Index): Swift.Range<Swift.String.Index>;
    /**
     * Finds the entire range of all tokens contained completely or partially within the specified range.
     * @paramLabel for
     */
    tokenRange(_for: Swift.Range<Swift.String.Index>): Swift.Range<Swift.String.Index>;
    /**
     * Enumerates over a given range of the string and calls the specified block for each token.
     * @paramLabel in
     * @paramLabel using
     */
    enumerateTokens(_in: Swift.Range<Swift.String.Index>, using: (param0: [Swift.Range<Swift.String.Index>, NaturalLanguage.NLTokenizer.Attributes])=> Swift.Bool): void;
    /**
     * Tokenizes the string within the provided range.
     * @paramLabel for
     */
    tokens(_for: Swift.Range<Swift.String.Index>): Swift.Range<Swift.String.Index>[];
}