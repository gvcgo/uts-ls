import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * A token type, lexical class, name, lemma, language, or script returned by a linguistic tagger for natural language text.
 */
export class NLTag{
    /**
     * Creates a new tag from the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a new tag from the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A tag indicating that the token is a word.
     */
    static word: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is punctuation.
     */
    static punctuation: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is white space of any sort.
     */
    static whitespace: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a non-linguistic item, such as a symbol.
     */
    static other: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a noun.
     */
    static noun: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a verb.
     */
    static verb: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an adjective
     */
    static adjective: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an adverb.
     */
    static adverb: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a pronoun.
     */
    static pronoun: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a determiner.
     */
    static determiner: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a particle.
     */
    static particle: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a preposition.
     */
    static preposition: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a number.
     */
    static number: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a conjunction.
     */
    static conjunction: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an interjection.
     */
    static interjection: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a classifier.
     */
    static classifier: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an idiom.
     */
    static idiom: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a word other than a kind described by other lexical classes (noun, verb, adjective, adverb, pronoun, determiner, particle, preposition, number, conjunction, interjection, classifier, and idiom).
     */
    static otherWord: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is punctuation at the end of a sentence.
     */
    static sentenceTerminator: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an open quote.
     */
    static openQuote: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a close quote.
     */
    static closeQuote: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an open parenthesis.
     */
    static openParenthesis: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a close parenthesis.
     */
    static closeParenthesis: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a word joiner, signifying that two tokens on each side should not be broken up.
     */
    static wordJoiner: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a dash.
     */
    static dash: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is punctuation other than a kind described by other lexical classes (sentence terminator, open or close quote, open or close parenthesis, word joiner, and dash).
     */
    static otherPunctuation: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a paragraph break.
     */
    static paragraphBreak: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is whitespace other than a kind described by other lexical classes (paragraph break).
     */
    static otherWhitespace: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a personal name.
     */
    static personalName: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is a place name.
     */
    static placeName: NaturalLanguage.NLTag
    /**
     * A tag indicating that the token is an organization name.
     */
    static organizationName: NaturalLanguage.NLTag
}