import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A spring-like behavior whose initial motion is damped over time so that the object settles at a specific point.
 */
export class UISnapBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Initializes a snap behavior with a dynamic item and a snap point.
     * @paramLabel item
     * @paramLabel snapTo
     */
    constructor(item: UIKit.UIDynamicItem, snapTo: CoreFoundation.CGPoint);
    /**
     * The point to which to snap.
     */
    snapPoint: CoreFoundation.CGPoint
    /**
     * The amount of oscillation of a dynamic item during the conclusion of a snap.
     */
    damping: CoreGraphics.CGFloat
    /**
     * Initializes a snap behavior with a dynamic item and a snap point.
     */
    constructor();
}