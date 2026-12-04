import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as SoundAnalysis from 'SoundAnalysis';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * A request that classifies sound using a Core ML model.
 */
export class SNClassifySoundRequest extends ObjectiveC.NSObject{
    /**
     * The amount of overlap between successive analysis windows when the model operates on a fixed-size audio block.
     */
    overlapFactor: Swift.Double
    /**
     * The duration of the audio buffer the request sends to the underlying sound classifier for each prediction.
     */
    windowDuration: CoreMedia.CMTime
    /**
     * A string array that contains every prediction label in the request’s underlying sound classifier model.
     */
    knownClassifications: Swift.String[]
    /**
     * Creates a request that uses the framework’s built-in sound classification model.
     * @paramLabel mlModel
     */
    constructor(mlModel: CoreML.MLModel);
    /**
     * Creates a request that uses the framework’s built-in sound classification model.
     * @paramLabel classifierIdentifier
     */
    constructor(classifierIdentifier: SoundAnalysis.SNClassifierIdentifier);
    /**
     * A range or list of sound duration times the request’s underlying sound classifier supports.
     */
    windowDurationConstraint: SoundAnalysis.SNTimeDurationConstraint
}