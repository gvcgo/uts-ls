import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as ImageIO from 'ImageIO';
import * as CoreVideo from 'CoreVideo';
import * as Vision from 'Vision';

/**
 * An object that processes one or more image analysis requests pertaining to a single image.
 */
export class VNImageRequestHandler extends ObjectiveC.NSObject{
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel cvPixelBuffer
     * @paramLabel options
     */
    constructor(cvPixelBuffer: CoreVideo.CVBuffer, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel cvPixelBuffer
     * @paramLabel orientation
     * @paramLabel options
     */
    constructor(cvPixelBuffer: CoreVideo.CVBuffer, orientation: ImageIO.CGImagePropertyOrientation, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel cgImage
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel cgImage
     * @paramLabel orientation
     * @paramLabel options
     */
    constructor(cgImage: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel url
     * @paramLabel orientation
     * @paramLabel options
     */
    constructor(url: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel data
     * @paramLabel options
     */
    constructor(data: Foundation.Data, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel data
     * @paramLabel orientation
     * @paramLabel options
     */
    constructor(data: Foundation.Data, orientation: ImageIO.CGImagePropertyOrientation, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel cmSampleBuffer
     * @paramLabel options
     */
    constructor(cmSampleBuffer: CoreMedia.CMSampleBuffer, options: );
    /**
     * Creates a handler to be used for performing requests on an image with known orientation, at the specified URL.
     * @paramLabel cmSampleBuffer
     * @paramLabel orientation
     * @paramLabel options
     */
    constructor(cmSampleBuffer: CoreMedia.CMSampleBuffer, orientation: ImageIO.CGImagePropertyOrientation, options: );
    /**
     * Schedules Vision requests to be performed.
     * @paramLabel _
     */
    perform(param1: Vision.VNRequest[]): void;
}