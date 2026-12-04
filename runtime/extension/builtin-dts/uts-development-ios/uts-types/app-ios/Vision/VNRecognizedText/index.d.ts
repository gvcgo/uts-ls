import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * Text recognized in an image through a text recognition request.
 */
export class VNRecognizedText extends ObjectiveC.NSObject{
    /**
     * The top candidate for recognized text.
     */
    string: Swift.String
    /**
     * A normalized confidence score for the text recognition result.
     */
    confidence: Swift.Float
    constructor();
    /**
     * Calculates the bounding box around the characters in the range of the string.
     * @paramLabel for
     */
    boundingBox(_for: Swift.Range<Swift.String.Index>): Vision.VNRectangleObservation;
}