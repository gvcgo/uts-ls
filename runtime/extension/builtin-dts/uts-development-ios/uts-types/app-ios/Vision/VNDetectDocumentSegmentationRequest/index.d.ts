import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An object that detects rectangular regions that contain text in the input image.
 */
export class VNDetectDocumentSegmentationRequest extends Vision.VNImageBasedRequest{
    /**
     * The results of a document segmentation request.
     */
    results: Vision.VNRectangleObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}