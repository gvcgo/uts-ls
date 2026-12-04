import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * An image processor that identifies notable features (such as faces and barcodes) in a still image or video.
 */
export class CIDetector extends ObjectiveC.NSObject{
    /**
     * Creates and returns a configured detector.
     * @paramLabel ofType
     * @paramLabel context
     * @paramLabel options
     */
    constructor(ofType: Swift.String, context: CoreImage.CIContext, options: );
    /**
     * Searches for features in an image based on the specified image orientation.
     * @paramLabel in
     */
    features(_in: CoreImage.CIImage): CoreImage.CIFeature[];
    /**
     * Searches for features in an image based on the specified image orientation.
     * @paramLabel in
     * @paramLabel options
     */
    features(_in: CoreImage.CIImage, options: ): CoreImage.CIFeature[];
    /**
     * Creates and returns a configured detector.
     */
    constructor();
}