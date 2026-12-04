import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * The name, type, and constraints of an input or output feature.
 */
export class MLFeatureDescription extends ObjectiveC.NSObject{
    /**
     * The name of this feature.
     */
    name: Swift.String
    /**
     * The type of this feature.
     */
    type: CoreML.MLFeatureType
    /**
     * A Boolean value that indicates whether this feature is optional.
     */
    isOptional: Swift.Bool
    /**
     * Checks whether the model will accept an input feature value. 
     * @paramLabel _
     */
    isAllowedValue(param1: CoreML.MLFeatureValue): Swift.Bool;
    constructor();
    /**
     * The constraints on a multidimensional array feature.
     */
    multiArrayConstraint: CoreML.MLMultiArrayConstraint
    /**
     * The size and format constraints for an image feature.
     */
    imageConstraint: CoreML.MLImageConstraint
    /**
     * The constraint for a dictionary feature.
     */
    dictionaryConstraint: CoreML.MLDictionaryConstraint
    /**
     * The constraints for a sequence feature.
     */
    sequenceConstraint: CoreML.MLSequenceConstraint
}