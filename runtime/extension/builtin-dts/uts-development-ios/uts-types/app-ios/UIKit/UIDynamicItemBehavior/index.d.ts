import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A base dynamic animation configuration for one or more dynamic items. 
 */
export class UIDynamicItemBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Initializes a dynamic item behavior with an array of dynamic items.
     * @paramLabel items
     */
    constructor(items: UIKit.UIDynamicItem[]);
    /**
     * Adds a dynamic item to the dynamic item behavior’s item array.
     * @paramLabel _
     */
    addItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Removes a specific dynamic item from the dynamic item behavior.
     * @paramLabel _
     */
    removeItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Returns the set of dynamic items you’ve added to the dynamic item behavior.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * The amount of elasticity applied to collisions for the behavior’s dynamic items.
     */
    elasticity: CoreGraphics.CGFloat
    /**
     * The linear resistance for the behavior’s dynamic items when two slide against each other.
     */
    friction: CoreGraphics.CGFloat
    /**
     * The relative mass density of the behavior’s dynamic items.
     */
    density: CoreGraphics.CGFloat
    /**
     * The linear resistance for the behavior’s dynamic items, which reduces their linear velocity over time.
     */
    resistance: CoreGraphics.CGFloat
    /**
     * The angular resistance for the behavior’s dynamic items.
     */
    angularResistance: CoreGraphics.CGFloat
    /**
     * The charge associated with the item.
     */
    charge: CoreGraphics.CGFloat
    /**
     * A Boolean value indicating whether the item is anchored to its current position.
     */
    isAnchored: Swift.Bool
    /**
     * Specifies whether rotation is allowed for the behavior’s dynamic items.
     */
    allowsRotation: Swift.Bool
    /**
     * Adds a specified linear velocity to a dynamic item.
     * @paramLabel _
     * @paramLabel for
     */
    addLinearVelocity(param1: CoreFoundation.CGPoint, _for: UIKit.UIDynamicItem): void;
    /**
     * Returns the linear velocity for a specified dynamic item.
     * @paramLabel for
     */
    linearVelocity(_for: UIKit.UIDynamicItem): CoreFoundation.CGPoint;
    /**
     * Adds a specified angular velocity to a dynamic item.
     * @paramLabel _
     * @paramLabel for
     */
    addAngularVelocity(param1: CoreGraphics.CGFloat, _for: UIKit.UIDynamicItem): void;
    /**
     * Returns the angular velocity for a specified dynamic item.
     * @paramLabel for
     */
    angularVelocity(_for: UIKit.UIDynamicItem): CoreGraphics.CGFloat;
    /**
     * Initializes a dynamic item behavior with an array of dynamic items.
     */
    constructor();
}