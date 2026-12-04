import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * A collection of terms and their labels, which take precedence over a word tagger.
 */
export class NLGazetteer extends ObjectiveC.NSObject{
    /**
     * Creates a gazetteer from a set of labels for terms represented by a dictionary.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * Creates a gazetteer from a set of labels for terms represented by a dictionary.
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    /**
     * Creates a gazetteer from a set of labels for terms represented by a dictionary.
     * @paramLabel dictionary
     * @paramLabel language
     */
    constructor(dictionary: , language: NaturalLanguage.NLLanguage);
    /**
     * Retrieves the label for the given term.
     * @paramLabel for
     */
    label(_for: Swift.String): Swift.String;
    /**
     * The language of the gazetteer.
     */
    language: NaturalLanguage.NLLanguage
    /**
     * The gazetteer represented as a data instance.
     */
    data: Foundation.Data
    /**
     * Creates a gazetteer from a set of labels for terms represented by a dictionary and saves the gazetteer to a file.
     * @paramLabel _
     * @paramLabel language
     * @paramLabel to
     */
    static write(param1: , language: NaturalLanguage.NLLanguage, to: Foundation.URL): void;
    /**
     * Creates a gazetteer from a set of labels for terms represented by a dictionary.
     */
    constructor();
}