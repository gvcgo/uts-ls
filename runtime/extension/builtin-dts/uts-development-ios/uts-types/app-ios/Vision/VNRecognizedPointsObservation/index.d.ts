import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Vision from 'Vision';

/**
 * An observation that provides the points the analysis recognized.
 */
export class VNRecognizedPointsObservation extends Vision.VNObservation{
    /**
     * The available point keys in the observation.
     */
    availableKeys: Vision.VNRecognizedPointKey[]
    /**
     * The available point group keys in the observation.
     */
    availableGroupKeys: Vision.VNRecognizedPointGroupKey[]
    /**
     * Retrieves a recognized point for a key.
     * @paramLabel forKey
     */
    recognizedPoint(forKey: Vision.VNRecognizedPointKey): Vision.VNRecognizedPoint;
    /**
     * Retrieves the recognized points for a key.
     * @paramLabel forGroupKey
     */
    recognizedPoints(forGroupKey: Vision.VNRecognizedPointGroupKey): ;
    /**
     * Retrieves the grouping of normalized point coordinates and confidence scores in a format compatible with Core ML.
     */
    keypointsMultiArray(): CoreML.MLMultiArray;
}