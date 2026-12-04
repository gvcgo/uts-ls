import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An object that represents a normalized point in an image, along with an identifier label and a confidence value.
 */
export class VNRecognizedPoint extends Vision.VNDetectedPoint{
    /**
     * The point’s identifier label.
     */
    identifier: Vision.VNRecognizedPointKey
}