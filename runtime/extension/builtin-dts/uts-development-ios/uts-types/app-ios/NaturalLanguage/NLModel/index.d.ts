export * from "./ModelType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as NaturalLanguage from 'NaturalLanguage';

/**
 * A custom model trained to classify or tag natural language text.
 */
export class NLModel extends ObjectiveC.NSObject{
    /**
     * Creates a new natural language model based on a compiled Core ML model at the given URL.
     * @paramLabel contentsOf
     */
    constructor(contentsOf: Foundation.URL);
    /**
     * A configuration describing the natural language model.
     */
    configuration: NaturalLanguage.NLModelConfiguration
    /**
     * Predicts a label for the given input string.
     * @paramLabel for
     */
    predictedLabel(_for: Swift.String): Swift.String;
    /**
     * Predicts a label for each string in the given array.
     * @paramLabel forTokens
     */
    predictedLabels(forTokens: Swift.String[]): Swift.String[];
    /**
     * Creates a new natural language model based on a compiled Core ML model at the given URL.
     */
    constructor();
    /**
     * Predicts multiple possible labels for each string in the given array.
     * @paramLabel for
     * @paramLabel maximumCount
     */
    predictedLabelHypotheses(_for: Swift.String, maximumCount: Swift.Int): ;
    /**
     * Predicts multiple possible labels for each string in the given array.
     * @paramLabel forTokens
     * @paramLabel maximumCount
     */
    predictedLabelHypotheses(forTokens: Swift.String[], maximumCount: Swift.Int): [];
}