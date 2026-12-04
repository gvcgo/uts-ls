import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An object that produces a heat map that identifies the parts of an image most likely to draw attention.
 */
export class VNGenerateAttentionBasedSaliencyImageRequest extends Vision.VNImageBasedRequest{
    /**
     * The results of the image saliency request.
     */
    results: Vision.VNSaliencyImageObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}