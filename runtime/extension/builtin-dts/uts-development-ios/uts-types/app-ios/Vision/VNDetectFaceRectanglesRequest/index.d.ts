import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * A request that finds faces within an image.
 */
export class VNDetectFaceRectanglesRequest extends Vision.VNImageBasedRequest{
    /**
     * The results of the face detection request.
     */
    results: Vision.VNFaceObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}