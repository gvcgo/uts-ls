import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * A request that produces a floating-point number that represents the capture quality of a face in a photo.
 */
export class VNDetectFaceCaptureQualityRequest extends Vision.VNImageBasedRequest{
    /**
     * The results of the face-capture quality request.
     */
    results: Vision.VNFaceObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}