import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * A map of strings to vectors, which locates neighboring, similar strings.
 */
export class NLEmbedding extends ObjectiveC.NSObject{
    /**
     * Retrieves a word embedding for a given language and revision.
     * @paramLabel for
     */
    static wordEmbedding(_for: NaturalLanguage.NLLanguage): NaturalLanguage.NLEmbedding;
    /**
     * Retrieves a word embedding for a given language and revision.
     * @paramLabel for
     * @paramLabel revision
     */
    static wordEmbedding(_for: NaturalLanguage.NLLanguage, revision: Swift.Int): NaturalLanguage.NLEmbedding;
    /**
     * Retrieves a sentence embedding for a given language and revision.
     * @paramLabel for
     */
    static sentenceEmbedding(_for: NaturalLanguage.NLLanguage): NaturalLanguage.NLEmbedding;
    /**
     * Retrieves a sentence embedding for a given language and revision.
     * @paramLabel for
     * @paramLabel revision
     */
    static sentenceEmbedding(_for: NaturalLanguage.NLLanguage, revision: Swift.Int): NaturalLanguage.NLEmbedding;
    /**
     * Creates a word embedding from a model file.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Requests a Boolean value that indicates whether the term is in the vocabulary.
     * @paramLabel _
     */
    contains(param1: Swift.String): Swift.Bool;
    /**
     * The number of dimensions in the vocabulary’s vector space.
     */
    dimension: Swift.Int
    /**
     * The number of words in the vocabulary.
     */
    vocabularySize: Swift.Int
    /**
     * The language of the text in the word embedding.
     */
    language: NaturalLanguage.NLLanguage
    /**
     * The revision of the word embedding.
     */
    revision: Swift.Int
    /**
     * Retrieves all version numbers of a word embedding for the given language.
     * @paramLabel for
     */
    static supportedRevisions(_for: NaturalLanguage.NLLanguage): Foundation.IndexSet;
    /**
     * Retrieves the current version of a word embedding for the given language.
     * @paramLabel for
     */
    static currentRevision(_for: NaturalLanguage.NLLanguage): Swift.Int;
    /**
     * Retrieves all version numbers of a sentence embedding for the given language.
     * @paramLabel for
     */
    static supportedSentenceEmbeddingRevisions(_for: NaturalLanguage.NLLanguage): Foundation.IndexSet;
    /**
     * Retrieves the current version of a sentence embedding for the given language.
     * @paramLabel for
     */
    static currentSentenceEmbeddingRevision(_for: NaturalLanguage.NLLanguage): Swift.Int;
    /**
     * Creates a word embedding from a model file.
     */
    constructor();
    /**
     * Calculates the distance between two strings in the vocabulary space.
     * @paramLabel between
     * @paramLabel and
     * @paramLabel distanceType
     */
    distance(between: Swift.String, and: Swift.String, distanceType: NaturalLanguage.NLDistanceType): Swift.Double;
    /**
     * Passes the nearest strings of a location in the vocabulary space to a closure.
     * @paramLabel for
     * @paramLabel maximumCount
     * @paramLabel distanceType
     * @paramLabel using
     */
    enumerateNeighbors(_for: Swift.String, maximumCount: Swift.Int, distanceType: NaturalLanguage.NLDistanceType, using: (param0: [Swift.String, Swift.Double])=> Swift.Bool): void;
    /**
     * Retrieves a limited number of strings near a location in the vocabulary space.
     * @paramLabel for
     * @paramLabel maximumCount
     * @paramLabel distanceType
     */
    neighbors(_for: Swift.String, maximumCount: Swift.Int, distanceType: NaturalLanguage.NLDistanceType): [Swift.String, Swift.Double][];
    /**
     * Passes the nearest strings of a location in the vocabulary space to a closure.
     * @paramLabel for
     * @paramLabel maximumCount
     * @paramLabel distanceType
     * @paramLabel using
     */
    enumerateNeighbors(_for: Swift.Double[], maximumCount: Swift.Int, distanceType: NaturalLanguage.NLDistanceType, using: (param0: [Swift.String, Swift.Double])=> Swift.Bool): void;
    /**
     * Retrieves a limited number of strings near a location in the vocabulary space.
     * @paramLabel for
     * @paramLabel maximumCount
     * @paramLabel distanceType
     */
    neighbors(_for: Swift.Double[], maximumCount: Swift.Int, distanceType: NaturalLanguage.NLDistanceType): [Swift.String, Swift.Double][];
    /**
     * Requests the vector for the given term.
     * @paramLabel for
     */
    vector(_for: Swift.String): Swift.Double[];
    /**
     * Exports the word embedding contained within a Core ML model file at the given URL.
     * @paramLabel _
     * @paramLabel language
     * @paramLabel revision
     * @paramLabel to
     */
    static write(param1: , language: NaturalLanguage.NLLanguage, revision: Swift.Int, to: Foundation.URL): void;
}