export * from "./AnalysisTypes"
export * from "./Configuration"

import * as Foundation from 'Foundation';
import * as CoreVideo from 'CoreVideo';
import * as CoreImage from 'CoreImage';
import * as ImageIO from 'ImageIO';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as VisionKit from 'VisionKit';

/**
 * An object that finds items in images that the user can interact with, such as text and QR codes.
 */
export class ImageAnalyzer{
    /**
     * Creates an image analyzer for finding text and machine-readable codes in images.
     */
    constructor();
    /**
     * A Boolean value that indicates whether the device supports Live Text for images.
     */
    static isSupported: Swift.Bool
    /**
     * The identifiers for the languages that the image analyzer recognizes.
     */
    static supportedTextRecognitionLanguages: Swift.String[]
    /**
     * Returns the data for providing a Live Text interaction with an image at a URL and in the specified orientation.
     * @paramLabel _
     * @paramLabel configuration
     */
    analyze(param1: UIKit.UIImage, configuration: VisionKit.ImageAnalyzer.Configuration): VisionKit.ImageAnalysis;
    /**
     * Returns the data for providing a Live Text interaction with an image at a URL and in the specified orientation.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel configuration
     */
    analyze(param1: UIKit.UIImage, orientation: UIKit.UIImage.Orientation, configuration: VisionKit.ImageAnalyzer.Configuration): VisionKit.ImageAnalysis;
    /**
     * Returns the data for providing a Live Text interaction with an image at a URL and in the specified orientation.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel configuration
     */
    analyze(param1: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation, configuration: VisionKit.ImageAnalyzer.Configuration): VisionKit.ImageAnalysis;
    /**
     * Returns the data for providing a Live Text interaction with an image at a URL and in the specified orientation.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel configuration
     */
    analyze(param1: CoreImage.CIImage, orientation: ImageIO.CGImagePropertyOrientation, configuration: VisionKit.ImageAnalyzer.Configuration): VisionKit.ImageAnalysis;
    /**
     * Returns the data for providing a Live Text interaction with an image at a URL and in the specified orientation.
     * @paramLabel _
     * @paramLabel orientation
     * @paramLabel configuration
     */
    analyze(param1: CoreVideo.CVBuffer, orientation: ImageIO.CGImagePropertyOrientation, configuration: VisionKit.ImageAnalyzer.Configuration): VisionKit.ImageAnalysis;
    /**
     * Returns the data for providing a Live Text interaction with an image at a URL and in the specified orientation.
     * @paramLabel imageAt
     * @paramLabel orientation
     * @paramLabel configuration
     */
    analyze(imageAt: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation, configuration: VisionKit.ImageAnalyzer.Configuration): VisionKit.ImageAnalysis;
}