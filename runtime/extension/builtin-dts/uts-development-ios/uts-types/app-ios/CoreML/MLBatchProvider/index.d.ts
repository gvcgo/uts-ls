import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * An interface that represents a collection of feature providers.
 */
export interface MLBatchProvider<MLBatchProvider>{
    /**
     * The number of feature providers in this batch.
     */
    count: Swift.Int
    /**
     * Returns the feature provider at the given index.
     * @paramLabel at
     */
    features<MLBatchProvider>(at: Swift.Int): CoreML.MLFeatureProvider;
}