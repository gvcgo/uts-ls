import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * An interface that represents a collection of values for either a model's input or its output.
 */
export interface MLFeatureProvider<MLFeatureProvider>{
    /**
     * The set of valid feature names.
     */
    featureNames: Swift.Set<Swift.String>
    /**
     * Accesses the feature value given the feature's name.
     * @paramLabel for
     */
    featureValue<MLFeatureProvider>(_for: Swift.String): CoreML.MLFeatureValue;
}