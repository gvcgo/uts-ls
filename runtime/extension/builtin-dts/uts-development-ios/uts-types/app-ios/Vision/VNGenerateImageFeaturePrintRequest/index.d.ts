import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An image-based request to generate feature prints from an image.
 */
export class VNGenerateImageFeaturePrintRequest extends Vision.VNImageBasedRequest{
    /**
     * An optional setting that tells the algorithm how to scale an input image before generating the feature print.
     */
    imageCropAndScaleOption: Vision.VNImageCropAndScaleOption
    /**
     * The results of the feature print request.
     */
    results: Vision.VNFeaturePrintObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}