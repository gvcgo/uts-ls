export * from "./Mode"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A behavior that applies a continuous or instantaneous force to one or more dynamic items, causing those items to change position accordingly.
 */
export class UIPushBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Initializes a push behavior with an array of dynamic items.
     * @paramLabel items
     * @paramLabel mode
     */
    constructor(items: UIKit.UIDynamicItem[], mode: UIKit.UIPushBehavior.Mode);
    /**
     * Adds a dynamic item to the behavior’s dynamic item array.
     * @paramLabel _
     */
    addItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Removes a specific dynamic item from the behavior.
     * @paramLabel _
     */
    removeItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Returns the set of dynamic items you’ve added to the push behavior.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * Returns the offset, from the center of a dynamic item, at which the push behavior’s force vector is applied.
     * @paramLabel for
     */
    targetOffsetFromCenter(_for: UIKit.UIDynamicItem): UIKit.UIOffset;
    /**
     * Sets the offset, from the center of a dynamic item, at which to apply the push behavior’s force vector.
     * @paramLabel _
     * @paramLabel for
     */
    setTargetOffsetFromCenter(param1: UIKit.UIOffset, _for: UIKit.UIDynamicItem): void;
    /**
     * Returns the force mode for the push behavior.
     */
    mode: UIKit.UIPushBehavior.Mode
    /**
     * The state of the push behavior’s force: either active or inactive.
     */
    active: Swift.Bool
    /**
     * The angle, in radians, of the force vector for the behavior.
     */
    angle: CoreGraphics.CGFloat
    /**
     * The magnitude of the force vector for the push behavior.
     */
    magnitude: CoreGraphics.CGFloat
    /**
     * The direction of the force vector for the behavior, expressed as 
 and 
 components and using standard UIKit geometry.
     */
    pushDirection: CoreFoundation.CGVector
    /**
     * Sets the angle and magnitude of the force vector for the behavior.
     * @paramLabel _
     * @paramLabel magnitude
     */
    setAngle(param1: CoreGraphics.CGFloat, magnitude: CoreGraphics.CGFloat): void;
    /**
     * Initializes a push behavior with an array of dynamic items.
     */
    constructor();
}