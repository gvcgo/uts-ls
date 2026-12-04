import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A set of methods for converting between different frames of reference on a screen.
 */
export interface UICoordinateSpace<UICoordinateSpace> extends NSObjectProtocol{
    /**
     * Converts a rectangle from the specified coordinate space to the coordinate space of the current object.
     * @paramLabel _
     * @paramLabel to
     */
    convert<UICoordinateSpace>(param1: CoreFoundation.CGPoint, to: UIKit.UICoordinateSpace): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from the specified coordinate space to the coordinate space of the current object.
     * @paramLabel _
     * @paramLabel from
     */
    convert<UICoordinateSpace>(param1: CoreFoundation.CGPoint, from: UIKit.UICoordinateSpace): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from the specified coordinate space to the coordinate space of the current object.
     * @paramLabel _
     * @paramLabel to
     */
    convert<UICoordinateSpace>(param1: CoreFoundation.CGRect, to: UIKit.UICoordinateSpace): CoreFoundation.CGRect;
    /**
     * Converts a rectangle from the specified coordinate space to the coordinate space of the current object.
     * @paramLabel _
     * @paramLabel from
     */
    convert<UICoordinateSpace>(param1: CoreFoundation.CGRect, from: UIKit.UICoordinateSpace): CoreFoundation.CGRect;
    /**
     * The bounds rectangle describing the item’s location and size in its own coordinate system. 
     */
    bounds: CoreFoundation.CGRect
}