import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An image analysis request that uses a Core ML model to process images.
 */
export class VNCoreMLRequest extends Vision.VNImageBasedRequest{
    /**
     * The 
 model on which the request is based, wrapped in a 
.
     */
    model: Vision.VNCoreMLModel
    /**
     * An optional setting informing the Vision algorithm how to scale an input image.
     */
    imageCropAndScaleOption: Vision.VNImageCropAndScaleOption
    /**
     * Creates a model container to be used with 
 based on a 
 model, with an optional completion handler.
     * @paramLabel model
     */
    constructor(model: Vision.VNCoreMLModel);
    /**
     * Creates a model container to be used with 
 based on a 
 model, with an optional completion handler.
     * @paramLabel model
     * @paramLabel completionHandler
     */
    constructor(model: Vision.VNCoreMLModel, completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}