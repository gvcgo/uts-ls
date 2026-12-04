import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * Information about a model that’s stored in a Core ML model file.
 */
export class MLModelMetadata{
    /**
     * The author of the model.
     */
    author: Swift.String
    /**
     * A short text description of the model.
     */
    shortDescription: Swift.String
    /**
     * The license governing the use of the model.
     */
    license: Swift.String
    /**
     * The model version.
     */
    version: Swift.String
    /**
     * A dictionary that encodes key value pairs to hold additional information
 
about the model.
     */
    additional: 
    /**
     * Creates a new metadata instance for a machine learning model.
     * @paramLabel author
     * @paramLabel shortDescription
     * @paramLabel license
     * @paramLabel version
     * @paramLabel additional
     */
    constructor(author: Swift.String, shortDescription: Swift.String, license: Swift.String, version: Swift.String, additional: );
}