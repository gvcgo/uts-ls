import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A token, lexical class, name, lemma, language, or script returned by a linguistic tagger for natural language text.
 */
export class NSLinguisticTag{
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
     * The token indicates a word.
     */
    static word: Foundation.NSLinguisticTag
    /**
     * The token indicates punctuation.
     */
    static punctuation: Foundation.NSLinguisticTag
    /**
     * The token indicates white space of any sort.
     */
    static whitespace: Foundation.NSLinguisticTag
    /**
     * The token indicates a non-linguistic item, such as a symbol.
     */
    static other: Foundation.NSLinguisticTag
    /**
     * The token is a noun.
     */
    static noun: Foundation.NSLinguisticTag
    /**
     * This token is a verb.
     */
    static verb: Foundation.NSLinguisticTag
    /**
     * This token is an adjective
     */
    static adjective: Foundation.NSLinguisticTag
    /**
     * This token is an adverb.
     */
    static adverb: Foundation.NSLinguisticTag
    /**
     * This token is a pronoun.
     */
    static pronoun: Foundation.NSLinguisticTag
    /**
     * This token is a determiner.
     */
    static determiner: Foundation.NSLinguisticTag
    /**
     * This token is a particle.
     */
    static particle: Foundation.NSLinguisticTag
    /**
     * This token is a preposition.
     */
    static preposition: Foundation.NSLinguisticTag
    /**
     * This token is a number.
     */
    static number: Foundation.NSLinguisticTag
    /**
     * This token is a conjunction.
     */
    static conjunction: Foundation.NSLinguisticTag
    /**
     * This token is an interjection.
     */
    static interjection: Foundation.NSLinguisticTag
    /**
     * This token is a classifier.
     */
    static classifier: Foundation.NSLinguisticTag
    /**
     * This token is an idiom.
     */
    static idiom: Foundation.NSLinguisticTag
    /**
     * This token is a word other than a kind described by other lexical classes (noun, verb, adjective, adverb, pronoun, determiner, particle, preposition, number, conjunction, interjection, classifier, and idiom).
     */
    static otherWord: Foundation.NSLinguisticTag
    /**
     * This token is a sentence terminator.
     */
    static sentenceTerminator: Foundation.NSLinguisticTag
    /**
     * This token is an open quote.
     */
    static openQuote: Foundation.NSLinguisticTag
    /**
     * This token is a close quote.
     */
    static closeQuote: Foundation.NSLinguisticTag
    /**
     * This token is an open parenthesis.
     */
    static openParenthesis: Foundation.NSLinguisticTag
    /**
     * This token is a close parenthesis.
     */
    static closeParenthesis: Foundation.NSLinguisticTag
    /**
     * This token is a word joiner.
     */
    static wordJoiner: Foundation.NSLinguisticTag
    /**
     * This token is a dash.
     */
    static dash: Foundation.NSLinguisticTag
    /**
     * This token is punctuation other than a kind described by other lexical classes (sentence terminator, open or close quote, open or close parenthesis, word joiner, and dash).
     */
    static otherPunctuation: Foundation.NSLinguisticTag
    /**
     * This token is a paragraph break.
     */
    static paragraphBreak: Foundation.NSLinguisticTag
    /**
     * This token is whitespace other than a kind described by other lexical classes (paragraph break).
     */
    static otherWhitespace: Foundation.NSLinguisticTag
    /**
     * This token is a personal name.
     */
    static personalName: Foundation.NSLinguisticTag
    /**
     * This token is a place name.
     */
    static placeName: Foundation.NSLinguisticTag
    /**
     * This token is an organization name.
     */
    static organizationName: Foundation.NSLinguisticTag
}