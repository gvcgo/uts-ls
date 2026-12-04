export * from "./Mode"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that confers to a specified array of dynamic items the ability to engage in collisions with each other and with the behavior’s specified boundaries. 
 */
export class UICollisionBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Initializes a collision behavior with an array of dynamic items.
     * @paramLabel items
     */
    constructor(items: UIKit.UIDynamicItem[]);
    /**
     * Adds a dynamic item to the collision behavior’s item array.
     * @paramLabel _
     */
    addItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Removes a specific dynamic item from the collision behavior.
     * @paramLabel _
     */
    removeItem(param1: UIKit.UIDynamicItem): void;
    /**
     * Returns the set of dynamic items you’ve added to the collision behavior.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * The type of edges that participate in collisions for the collision behavior.
     */
    collisionMode: UIKit.UICollisionBehavior.Mode
    /**
     * Specifies whether a boundary based on the reference system is active.
     */
    translatesReferenceBoundsIntoBoundary: Swift.Bool
    /**
     * Specifies a collision boundary based on the bounds of the animation reference system, with optional insets.
     * @paramLabel with
     */
    setTranslatesReferenceBoundsIntoBoundary(_with: UIKit.UIEdgeInsets): void;
    /**
     * Adds a collision boundary, specified as a line segment, to the collision behavior.
     * @paramLabel withIdentifier
     * @paramLabel for
     */
    addBoundary(withIdentifier: Foundation.NSCopying, _for: UIKit.UIBezierPath): void;
    /**
     * Adds a collision boundary, specified as a line segment, to the collision behavior.
     * @paramLabel withIdentifier
     * @paramLabel from
     * @paramLabel to
     */
    addBoundary(withIdentifier: Foundation.NSCopying, from: CoreFoundation.CGPoint, to: CoreFoundation.CGPoint): void;
    /**
     * Returns a specified Bezier-path boundary.
     * @paramLabel withIdentifier
     */
    boundary(withIdentifier: Foundation.NSCopying): UIKit.UIBezierPath;
    /**
     * Removes a specific collision boundary from the collision behavior.
     * @paramLabel withIdentifier
     */
    removeBoundary(withIdentifier: Foundation.NSCopying): void;
    /**
     * The set of boundary identifiers that you’ve added to the collision behavior.
     */
    boundaryIdentifiers: Foundation.NSCopying[]
    /**
     * Removes all previously-specified collision boundaries from the collision behavior.
     */
    removeAllBoundaries(): void;
    /**
     * The delegate object that you want to respond to collisions for the collision behavior.
     */
    collisionDelegate: UIKit.UICollisionBehaviorDelegate
    /**
     * Initializes a collision behavior with an array of dynamic items.
     */
    constructor();
}