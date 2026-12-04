import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as ImageIO from 'ImageIO';
import * as CoreVideo from 'CoreVideo';
import * as Vision from 'Vision';

/**
 * The abstract superclass for image analysis requests that operate on both the processed image and a secondary image.
 */
export class VNTargetedImageRequest extends Vision.VNImageBasedRequest{
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedCVPixelBuffer
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCVPixelBuffer: CoreVideo.CVBuffer, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedCVPixelBuffer
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCVPixelBuffer: CoreVideo.CVBuffer, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedCGImage
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCGImage: CoreGraphics.CGImage, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedCGImage
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCGImage: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedImageURL
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageURL: Foundation.URL, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedImageURL
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageURL: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedImageData
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageData: Foundation.Data, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedImageData
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageData: Foundation.Data, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedCMSampleBuffer
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCMSampleBuffer: CoreMedia.CMSampleBuffer, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * Creates a new request targeting an image of known orientation, at the specified URL, executing the completion handler when done.
     * @paramLabel targetedCMSampleBuffer
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCMSampleBuffer: CoreMedia.CMSampleBuffer, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}