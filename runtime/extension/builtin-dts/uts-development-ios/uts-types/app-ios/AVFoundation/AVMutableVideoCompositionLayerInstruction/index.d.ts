import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object used to modify the transform, cropping, and opacity ramps applied to a given track in a mutable composition.
 */
export class AVMutableVideoCompositionLayerInstruction extends AVFoundation.AVVideoCompositionLayerInstruction{
    /**
     * Creates a new mutable video composition layer instruction for the given track.
     * @paramLabel assetTrack
     */
    constructor(assetTrack: AVFoundation.AVAssetTrack);
    /**
     * The track identifier of the source track to which the compositor applies the instruction.
     */
    trackID: Swift.Int32
    /**
     * Sets a transform ramp to apply during a given time range.
     * @paramLabel fromStart
     * @paramLabel toEnd
     * @paramLabel timeRange
     */
    setTransformRamp(fromStart: CoreFoundation.CGAffineTransform, toEnd: CoreFoundation.CGAffineTransform, timeRange: CoreMedia.CMTimeRange): void;
    /**
     * Sets the transform value at a time within the time range of the instruction.
     * @paramLabel _
     * @paramLabel at
     */
    setTransform(param1: CoreFoundation.CGAffineTransform, at: CoreMedia.CMTime): void;
    /**
     * Sets an opacity ramp to apply during a specified time range.
     * @paramLabel fromStartOpacity
     * @paramLabel toEndOpacity
     * @paramLabel timeRange
     */
    setOpacityRamp(fromStartOpacity: Swift.Float, toEndOpacity: Swift.Float, timeRange: CoreMedia.CMTimeRange): void;
    /**
     * Sets the opacity value at a specific time within the time range of the instruction.
     * @paramLabel _
     * @paramLabel at
     */
    setOpacity(param1: Swift.Float, at: CoreMedia.CMTime): void;
    /**
     * Sets a crop rectangle ramp to apply during the specified time range.
     * @paramLabel fromStartCropRectangle
     * @paramLabel toEndCropRectangle
     * @paramLabel timeRange
     */
    setCropRectangleRamp(fromStartCropRectangle: CoreFoundation.CGRect, toEndCropRectangle: CoreFoundation.CGRect, timeRange: CoreMedia.CMTimeRange): void;
    /**
     * Sets the crop rectangle  value at a time within the time range of the instruction.
     * @paramLabel _
     * @paramLabel at
     */
    setCropRectangle(param1: CoreFoundation.CGRect, at: CoreMedia.CMTime): void;
    /**
     * Creates a new mutable video composition layer instruction for the given track.
     */
    constructor();
}