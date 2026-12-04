import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A set of methods that can make a custom object eligible to participate in UIKit Dynamics.
 */
export interface UIDynamicItem<UIDynamicItem> extends NSObjectProtocol{
    /**
     * The center point of the dynamic item.
     */
    center: CoreFoundation.CGPoint
    /**
     * Called when a dynamic animator needs the bounds of the dynamic item.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The rotation of the dynamic item.
     */
    transform: CoreFoundation.CGAffineTransform
    /**
     * The type of collision bounds associated with the item.
     */
    collisionBoundsType: UIKit.UIDynamicItemCollisionBoundsType
    /**
     * The path-based shape to use for the collision bounds.
     */
    collisionBoundingPath: UIKit.UIBezierPath
}