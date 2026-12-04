export * from "./QualityLevel"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An object that produces a matte image for a person that it finds in the input image.
 */
export class VNGeneratePersonSegmentationRequest extends Vision.VNStatefulRequest{
    /**
     * Creates a generate person segmentation request with a completion handler.
     */
    constructor();
    /**
     * Creates a generate person segmentation request with a completion handler.
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * A value that indicates how the request balances accuracy and performance.
     */
    qualityLevel: Vision.VNGeneratePersonSegmentationRequest.QualityLevel
    /**
     * The pixel format of the output image.
     */
    outputPixelFormat: Swift.UInt32
    /**
     * The results of the segmentation request.
     */
    results: Vision.VNPixelBufferObservation[]
}