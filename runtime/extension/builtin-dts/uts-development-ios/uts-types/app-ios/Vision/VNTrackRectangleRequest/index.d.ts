import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An image analysis request that tracks movement of a previously identified rectangular object across multiple images or video frames.
 */
export class VNTrackRectangleRequest extends Vision.VNTrackingRequest{
    /**
     * Creates a new rectangle tracking request with a rectangle observation.
     * @paramLabel rectangleObservation
     */
    constructor(rectangleObservation: Vision.VNRectangleObservation);
    /**
     * Creates a new rectangle tracking request with a rectangle observation.
     * @paramLabel rectangleObservation
     * @paramLabel completionHandler
     */
    constructor(rectangleObservation: Vision.VNRectangleObservation, completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}