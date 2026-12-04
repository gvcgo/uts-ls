import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An image analysis request that determines the horizon angle in an image.
 */
export class VNDetectHorizonRequest extends Vision.VNImageBasedRequest{
    /**
     * The results of the horizon detection request.
     */
    results: Vision.VNHorizonObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}