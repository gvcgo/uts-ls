import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * An object that represents an image that an image analysis request produces.
 */
export class VNPixelBufferObservation extends Vision.VNObservation{
    /**
     * The image that results from a request with image output.
     */
    pixelBuffer: CoreVideo.CVBuffer
    /**
     * A feature name that the CoreML model defines.
     */
    featureName: Swift.String
    constructor();
}