import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * The set of keys the model uses to store values in its metadata dictionary.
 */
export class MLModelMetadataKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Key for the overall description of the model.
     */
    static description: CoreML.MLModelMetadataKey
    /**
     * Key for the version of the model.
     */
    static versionString: CoreML.MLModelMetadataKey
    /**
     * Key for the author of the model.
     */
    static author: CoreML.MLModelMetadataKey
    /**
     * Key for the license of the model.
     */
    static license: CoreML.MLModelMetadataKey
    /**
     * Key for the model creator’s custom metadata.
     */
    static creatorDefinedKey: CoreML.MLModelMetadataKey
}