import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object to check a string (usually the text of a document) for misspelled words.  
 */
export class UITextChecker extends ObjectiveC.NSObject{
    /**
     * Initiates a search of a range of a string for a misspelled word.
     * @paramLabel in
     * @paramLabel range
     * @paramLabel startingAt
     * @paramLabel wrap
     * @paramLabel language
     */
    rangeOfMisspelledWord(_in: Swift.String, range: Foundation._NSRange, startingAt: Swift.Int, wrap: Swift.Bool, language: Swift.String): Foundation._NSRange;
    /**
     * Returns a list of words that are possible valid replacements for a misspelled word.
     * @paramLabel forWordRange
     * @paramLabel in
     * @paramLabel language
     */
    guesses(forWordRange: Foundation._NSRange, _in: Swift.String, language: Swift.String): Swift.String[];
    /**
     * Returns an array of strings that are possible completions for a partially entered word.
     * @paramLabel forPartialWordRange
     * @paramLabel in
     * @paramLabel language
     */
    completions(forPartialWordRange: Foundation._NSRange, _in: Swift.String, language: Swift.String): Swift.String[];
    /**
     * Tells the text checker to ignore the specified word when spell-checking.
     * @paramLabel _
     */
    ignoreWord(param1: Swift.String): void;
    /**
     * Returns the words that the text checker ignores when spell-checking.
     */
    ignoredWords: Swift.String[]
    /**
     * Tells the text checker to learn the specified word so that it doesn’t evaluate it as misspelled.
     * @paramLabel _
     */
    static learnWord(param1: Swift.String): void;
    /**
     * Returns whether the text checker has learned the specified word.
     * @paramLabel _
     */
    static hasLearnedWord(param1: Swift.String): Swift.Bool;
    /**
     * Tells the text checker to unlearn the specified word. 
     * @paramLabel _
     */
    static unlearnWord(param1: Swift.String): void;
    /**
     * Returns the languages that the text checker’s class can perform spell-checking for.
     */
    static availableLanguages: Swift.String[]
    constructor();
}