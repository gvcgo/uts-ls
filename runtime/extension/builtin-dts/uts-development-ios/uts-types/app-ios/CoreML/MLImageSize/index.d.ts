import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * The width and height of an image feature size.
 */
export class MLImageSize extends ObjectiveC.NSObject{
    /**
     * The width of an image feature in pixels.
     */
    pixelsWide: Swift.Int
    /**
     * The height of an image feature in pixels.
     */
    pixelsHigh: Swift.Int
    constructor();
}