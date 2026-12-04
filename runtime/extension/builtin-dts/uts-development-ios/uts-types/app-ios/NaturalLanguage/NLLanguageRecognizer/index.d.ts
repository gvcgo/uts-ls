import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * The language of a body of text.
 */
export class NLLanguageRecognizer extends ObjectiveC.NSObject{
    /**
     * Finds the most likely language of a piece of text.
     * @paramLabel for
     */
    static dominantLanguage(_for: Swift.String): NaturalLanguage.NLLanguage;
    /**
     * Creates a recognizer that you can customize.
     */
    constructor();
    /**
     * Analyzes the piece of text to determine its dominant language.
     * @paramLabel _
     */
    processString(param1: Swift.String): void;
    /**
     * Resets the recognizer to its initial state.
     */
    reset(): void;
    /**
     * The most likely language for the processed text.
     */
    dominantLanguage: NaturalLanguage.NLLanguage
    /**
     * Limits the set of possible languages that the recognizer will return.
     */
    languageConstraints: NaturalLanguage.NLLanguage[]
    /**
     * A dictionary that maps languages to their probabilities in the language identification process.
     */
    languageHints: 
    /**
     * Generates the probabilities of possible languages for the processed text.
     * @paramLabel withMaximum
     */
    languageHypotheses(withMaximum: Swift.Int): ;
}