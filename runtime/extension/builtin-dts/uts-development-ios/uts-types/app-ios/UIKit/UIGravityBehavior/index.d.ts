import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An object that applies a gravity-like force to all of its associated dynamic items.   
 */
export class UIGravityBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Initializes a gravity behavior with an array of dynamic items.
     * @paramLabel items
     */
    constructor(items: UIKit.UIDynamicItem[]);
    /**
     * Associates the specified dynamic item with the gravity behavior.
     * @paramLabel _
     */
    addItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Removes the specified dynamic item from the gravity behavior.
     * @paramLabel _
     */
    removeItem(param1: UIKit.UIDynamicItem): void;
    /**
     * The set of dynamic items associated with the gravity behavior.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * The direction and magnitude of the gravitational force, expressed as a vector.
     */
    gravityDirection: CoreFoundation.CGVector
    /**
     * The direction of the gravity vector, expressed in radians in the reference coordinate system.
     */
    angle: CoreGraphics.CGFloat
    /**
     * The magnitude of the gravity vector.
     */
    magnitude: CoreGraphics.CGFloat
    /**
     * Sets the angle and magnitude of the gravity vector for the behavior.
     * @paramLabel _
     * @paramLabel magnitude
     */
    setAngle(param1: CoreGraphics.CGFloat, magnitude: CoreGraphics.CGFloat): void;
    /**
     * Initializes a gravity behavior with an array of dynamic items.
     */
    constructor();
}