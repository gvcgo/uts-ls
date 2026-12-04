export * from "./ComputationAccuracy"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as ImageIO from 'ImageIO';
import * as CoreVideo from 'CoreVideo';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An object that generates directional change vectors for each pixel in the targeted image.
 */
export class VNGenerateOpticalFlowRequest extends Vision.VNTargetedImageRequest{
    /**
     * The accuracy level for computing optical flow.
     */
    computationAccuracy: Vision.VNGenerateOpticalFlowRequest.ComputationAccuracy
    /**
     * The output buffer’s pixel format.
     */
    outputPixelFormat: Swift.UInt32
    keepNetworkOutput: Swift.Bool
    /**
     * The results of the request to generate optical flow.
     */
    results: Vision.VNPixelBufferObservation[]
    /**
     * @paramLabel targetedCVPixelBuffer
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCVPixelBuffer: CoreVideo.CVBuffer, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedCVPixelBuffer
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCVPixelBuffer: CoreVideo.CVBuffer, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedCGImage
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCGImage: CoreGraphics.CGImage, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedCGImage
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCGImage: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedImageURL
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageURL: Foundation.URL, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedImageURL
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageURL: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedImageData
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageData: Foundation.Data, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedImageData
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedImageData: Foundation.Data, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedCMSampleBuffer
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCMSampleBuffer: CoreMedia.CMSampleBuffer, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * @paramLabel targetedCMSampleBuffer
     * @paramLabel orientation
     * @paramLabel options
     * @paramLabel completionHandler
     */
    constructor(targetedCMSampleBuffer: CoreMedia.CMSampleBuffer, orientation: ImageIO.CGImagePropertyOrientation, options: , completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}