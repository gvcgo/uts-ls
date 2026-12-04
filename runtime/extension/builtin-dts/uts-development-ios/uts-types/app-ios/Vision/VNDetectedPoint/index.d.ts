import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An object that represents a normalized point in an image, along with a confidence value.
 */
export class VNDetectedPoint extends Vision.VNPoint{
    /**
     * A confidence score that indicates the detected point’s accuracy.
     */
    confidence: Swift.Float
}