import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';
import * as CreateMLComponents from 'CreateMLComponents';
import * as CoreFoundation from 'CoreFoundation';

export class ImageCropper{
    cropRectangle: CoreFoundation.CGRect
    /**
     * @paramLabel cropRectangle
     */
    constructor(cropRectangle: CoreFoundation.CGRect);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied(to: CoreImage.CIImage, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreImage.CIImage;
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