export * from "./Properties"
export * from "./TouchType"
export * from "./Phase"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object representing the location, size, movement, and force of a touch occurring on the screen.
 */
export class UITouch extends ObjectiveC.NSObject{
    /**
     * The time when the touch occurred or when it was last mutated.
     */
    timestamp: Swift.Double
    /**
     * The phase of the touch.
     */
    phase: UIKit.UITouch.Phase
    /**
     * The number of times the finger was tapped for this given touch.
     */
    tapCount: Swift.Int
    /**
     * The type of the touch.
     */
    type: UIKit.UITouch.TouchType
    /**
     * The radius (in points) of the touch.
     */
    majorRadius: CoreGraphics.CGFloat
    /**
     * The tolerance (in points) of the touch’s radius.
     */
    majorRadiusTolerance: CoreGraphics.CGFloat
    /**
     * The window in which the touch initially occurred.
     */
    window: UIKit.UIWindow
    /**
     * The view to which touches are being delivered, if any.
     */
    view: UIKit.UIView
    /**
     * The gesture recognizers that are receiving the touch object.
     */
    gestureRecognizers: UIKit.UIGestureRecognizer[]
    /**
     * Returns the current location of the touch in the coordinate system of the given node.
     * @paramLabel in
     */
    location(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Returns the previous location of the touch in the coordinate system of the given node.
     * @paramLabel in
     */
    previousLocation(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Returns a precise location for the touch, when available.
     * @paramLabel in
     */
    preciseLocation(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Returns a precise previous location for the touch, when available.
     * @paramLabel in
     */
    precisePreviousLocation(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * The force of the touch, where a value of 
 represents the force of an average touch (predetermined by the system, not user-specific).
     */
    force: CoreGraphics.CGFloat
    /**
     * The maximum possible force for a touch.
     */
    maximumPossibleForce: CoreGraphics.CGFloat
    /**
     * Returns the azimuth angle (in radians) of the stylus.
     * @paramLabel in
     */
    azimuthAngle(_in: UIKit.UIView): CoreGraphics.CGFloat;
    /**
     * Returns a unit vector that points in the direction of the azimuth of the stylus.
     * @paramLabel in
     */
    azimuthUnitVector(_in: UIKit.UIView): CoreFoundation.CGVector;
    /**
     * The altitude (in radians) of the stylus.
     */
    altitudeAngle: CoreGraphics.CGFloat
    /**
     * An index number that lets you correlate an updated touch with the original touch.
     */
    estimationUpdateIndex: Foundation.NSNumber
    /**
     * A set of touch properties whose values contain only estimates.
     */
    estimatedProperties: UIKit.UITouch.Properties
    /**
     * The set of touch properties for which updated values are expected in the future.
     */
    estimatedPropertiesExpectingUpdates: UIKit.UITouch.Properties
    constructor();
}