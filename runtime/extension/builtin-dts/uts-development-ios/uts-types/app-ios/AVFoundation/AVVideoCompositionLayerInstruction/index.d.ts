import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

/**
 * An object used to modify the transform, cropping, and opacity ramps applied to a given track in a composition.
 */
export class AVVideoCompositionLayerInstruction extends ObjectiveC.NSObject{
    /**
     * The track identifier of the source track to which the compositor will apply the instruction.
     */
    trackID: Swift.Int32
    /**
     * Obtains the transform ramp that includes a specified time.
     * @paramLabel for
     * @paramLabel start
     * @paramLabel end
     * @paramLabel timeRange
     */
    getTransformRamp(_for: CoreMedia.CMTime, start: Swift.UnsafeMutablePointer<CoreFoundation.CGAffineTransform>, end: Swift.UnsafeMutablePointer<CoreFoundation.CGAffineTransform>, timeRange: Swift.UnsafeMutablePointer<CoreMedia.CMTimeRange>): Swift.Bool;
    /**
     * Obtains the opacity ramp that includes a specified time.
     * @paramLabel for
     * @paramLabel startOpacity
     * @paramLabel endOpacity
     * @paramLabel timeRange
     */
    getOpacityRamp(_for: CoreMedia.CMTime, startOpacity: Swift.UnsafeMutablePointer<Swift.Float>, endOpacity: Swift.UnsafeMutablePointer<Swift.Float>, timeRange: Swift.UnsafeMutablePointer<CoreMedia.CMTimeRange>): Swift.Bool;
    /**
     * Obtains the crop rectangle ramp that includes the specified time.
     * @paramLabel for
     * @paramLabel startCropRectangle
     * @paramLabel endCropRectangle
     * @paramLabel timeRange
     */
    getCropRectangleRamp(_for: CoreMedia.CMTime, startCropRectangle: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, endCropRectangle: Swift.UnsafeMutablePointer<CoreFoundation.CGRect>, timeRange: Swift.UnsafeMutablePointer<CoreMedia.CMTimeRange>): Swift.Bool;
    constructor();
}