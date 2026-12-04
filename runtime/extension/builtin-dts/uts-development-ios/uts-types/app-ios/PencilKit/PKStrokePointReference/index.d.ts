import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as PencilKit from 'PencilKit';

/**
 * A class that represents the properties of a specific point along a stroke’s path.
 */
export class PKStrokePointReference extends ObjectiveC.NSObject{
    /**
     * Creates a new point with the provided properties.
     * @paramLabel location
     * @paramLabel timeOffset
     * @paramLabel size
     * @paramLabel opacity
     * @paramLabel force
     * @paramLabel azimuth
     * @paramLabel altitude
     */
    constructor(location: CoreFoundation.CGPoint, timeOffset: Swift.Double, size: CoreFoundation.CGSize, opacity: CoreGraphics.CGFloat, force: CoreGraphics.CGFloat, azimuth: CoreGraphics.CGFloat, altitude: CoreGraphics.CGFloat);
    /**
     * The location of this point.
     */
    location: CoreFoundation.CGPoint
    /**
     * The time offset since the start of the stroke path in seconds.
     */
    timeOffset: Swift.Double
    /**
     * The size of the point.
     */
    size: CoreFoundation.CGSize
    /**
     * Opacity of the point.
     */
    opacity: CoreGraphics.CGFloat
    /**
     * The azimuth of this point in radians.
     */
    azimuth: CoreGraphics.CGFloat
    /**
     * The amount of force applied by the touch.
     */
    force: CoreGraphics.CGFloat
    /**
     * The altitude of this point in radians.
     */
    altitude: CoreGraphics.CGFloat
}