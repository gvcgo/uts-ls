import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An image analysis request that finds regions of visible text in an image.
 */
export class VNDetectTextRectanglesRequest extends Vision.VNImageBasedRequest{
    /**
     * A Boolean value that indicates whether the request detects character bounding boxes.
     */
    reportCharacterBoxes: Swift.Bool
    /**
     * The results of the request to detect text rectangles.
     */
    results: Vision.VNTextObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}