import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * The width, height, and pixel format constraints of an image feature.
 */
export class MLImageConstraint extends ObjectiveC.NSObject{
    /**
     * The model's default height for an image feature.
     */
    pixelsHigh: Swift.Int
    /**
     * The model's default width for an image feature.
     */
    pixelsWide: Swift.Int
    /**
     * The model's pixel format for an image feature.
     */
    pixelFormatType: Swift.UInt32
    /**
     * Additional sizes this image feature supports.
     */
    sizeConstraint: CoreML.MLImageSizeConstraint
}