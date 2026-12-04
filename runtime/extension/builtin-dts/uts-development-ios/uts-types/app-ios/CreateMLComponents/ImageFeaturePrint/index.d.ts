import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as CoreImage from 'CoreImage';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Vision from 'Vision';

export class ImageFeaturePrint{
    cropAndScale: Vision.VNImageCropAndScaleOption
    /**
     * @paramLabel cropAndScale
     * @paramLabel context
     */
    constructor(cropAndScale: Vision.VNImageCropAndScaleOption, context: CoreImage.CIContext);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CoreImage.CIImage, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreML.MLShapedArray<Swift.Float>;
    debugDescription: Swift.String
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}