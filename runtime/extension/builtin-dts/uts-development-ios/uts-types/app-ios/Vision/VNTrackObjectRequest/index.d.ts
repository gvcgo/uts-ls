import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An image analysis request that tracks the movement of a previously identified object across multiple images or video frames.
 */
export class VNTrackObjectRequest extends Vision.VNTrackingRequest{
    /**
     * Creates a new object tracking request with a detected object observation.
     * @paramLabel detectedObjectObservation
     */
    constructor(detectedObjectObservation: Vision.VNDetectedObjectObservation);
    /**
     * Creates a new object tracking request with a detected object observation.
     * @paramLabel detectedObjectObservation
     * @paramLabel completionHandler
     */
    constructor(detectedObjectObservation: Vision.VNDetectedObjectObservation, completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}