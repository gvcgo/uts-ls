import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * An object that represents a collection of key-value information that a Core ML image analysis request produces.
 */
export class VNCoreMLFeatureValueObservation extends Vision.VNObservation{
    /**
     * The feature result of a 
 that outputs neither a classification nor an image.
     */
    featureValue: CoreML.MLFeatureValue
    /**
     * The name used in the model description of the CoreML model that produced this observation.
     */
    featureName: Swift.String
    constructor();
}