import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as ImageIO from 'ImageIO';
import * as CoreVideo from 'CoreVideo';
import * as Vision from 'Vision';

/**
 * An object that processes image analysis requests for each frame in a sequence.
 */
export class VNSequenceRequestHandler extends ObjectiveC.NSObject{
    /**
     * Initializes a sequence request handler.
     */
    constructor();
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel on
     */
    perform(param1: Vision.VNRequest[], on: CoreVideo.CVBuffer): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel on
     * @paramLabel orientation
     */
    perform(param1: Vision.VNRequest[], on: CoreVideo.CVBuffer, orientation: ImageIO.CGImagePropertyOrientation): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel on
     */
    perform(param1: Vision.VNRequest[], on: CoreGraphics.CGImage): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel on
     * @paramLabel orientation
     */
    perform(param1: Vision.VNRequest[], on: CoreGraphics.CGImage, orientation: ImageIO.CGImagePropertyOrientation): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel onImageURL
     */
    perform(param1: Vision.VNRequest[], onImageURL: Foundation.URL): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel onImageURL
     * @paramLabel orientation
     */
    perform(param1: Vision.VNRequest[], onImageURL: Foundation.URL, orientation: ImageIO.CGImagePropertyOrientation): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel onImageData
     */
    perform(param1: Vision.VNRequest[], onImageData: Foundation.Data): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel onImageData
     * @paramLabel orientation
     */
    perform(param1: Vision.VNRequest[], onImageData: Foundation.Data, orientation: ImageIO.CGImagePropertyOrientation): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel on
     */
    perform(param1: Vision.VNRequest[], on: CoreMedia.CMSampleBuffer): void;
    /**
     * Schedules one or more Vision requests to be performed on an image with known orientation, at a specific URL.
     * @paramLabel _
     * @paramLabel on
     * @paramLabel orientation
     */
    perform(param1: Vision.VNRequest[], on: CoreMedia.CMSampleBuffer, orientation: ImageIO.CGImagePropertyOrientation): void;
}