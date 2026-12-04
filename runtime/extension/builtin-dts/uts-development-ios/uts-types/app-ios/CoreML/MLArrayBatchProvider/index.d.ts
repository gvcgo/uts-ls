import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';

/**
 * A convenience wrapper for batches of feature providers.
 */
export class MLArrayBatchProvider extends ObjectiveC.NSObject{
    /**
     * The array of feature providers.
     */
    array: CoreML.MLFeatureProvider[]
    /**
     * Creates a batch provider based on feature names and their associated arrays of data.
     * @paramLabel array
     */
    constructor(array: CoreML.MLFeatureProvider[]);
    /**
     * Creates a batch provider based on feature names and their associated arrays of data.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Creates a batch provider based on feature names and their associated arrays of data.
     */
    constructor();
}