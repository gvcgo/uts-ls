import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * A request that finds rectangular regions that contain people in an image.
 */
export class VNDetectHumanRectanglesRequest extends Vision.VNImageBasedRequest{
    /**
     * A Boolean value that indicates whether the request requires detecting a full body or upper body only to produce a result.
     */
    upperBodyOnly: Swift.Bool
    /**
     * The results of the request to find rectangular regions that contain people in an image.
     */
    results: Vision.VNHumanObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}