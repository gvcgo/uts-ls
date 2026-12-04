import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';

/**
 * The constraint on the keys for a dictionary feature.
 */
export class MLDictionaryConstraint extends ObjectiveC.NSObject{
    /**
     * The key type for the dictionary.
     */
    keyType: CoreML.MLFeatureType
    constructor();
}