import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * The configuration parameters of a natural language model.
 */
export class NLModelConfiguration extends ObjectiveC.NSObject{
    /**
     * The natural language model type of the model.
     */
    type: NaturalLanguage.NLModel.ModelType
    /**
     * The language the model supports.
     */
    language: NaturalLanguage.NLLanguage
    /**
     * The version of the Natural Language framework that trained the model.
     */
    revision: Swift.Int
    /**
     * Returns the versions of the Natural Language framework the OS supports.
     * @paramLabel for
     */
    static supportedRevisions(_for: NaturalLanguage.NLModel.ModelType): Foundation.IndexSet;
    /**
     * Returns the current Natural Language framework version in the OS.
     * @paramLabel for
     */
    static currentRevision(_for: NaturalLanguage.NLModel.ModelType): Swift.Int;
    constructor();
}