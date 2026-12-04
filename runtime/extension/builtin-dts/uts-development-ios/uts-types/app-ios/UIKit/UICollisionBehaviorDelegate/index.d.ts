import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * To respond to UIKit dynamic item collisions, configure a custom class to adopt the 
 protocol. Then, in a collision behavior (an instance of the 
 class), set the delegate to be an instance of your custom class.
 */
export interface UICollisionBehaviorDelegate<UICollisionBehaviorDelegate> extends NSObjectProtocol{
    /**
     * Called when a collision between two dynamic items has ended.
     * @paramLabel _
     * @paramLabel beganContactFor
     * @paramLabel with
     * @paramLabel at
     */
    collisionBehavior<UICollisionBehaviorDelegate>(param1: UIKit.UICollisionBehavior, beganContactFor: UIKit.UIDynamicItem, _with: UIKit.UIDynamicItem, at: CoreFoundation.CGPoint): void;
    /**
     * Called when a collision between two dynamic items has ended.
     * @paramLabel _
     * @paramLabel endedContactFor
     * @paramLabel with
     */
    collisionBehavior<UICollisionBehaviorDelegate>(param1: UIKit.UICollisionBehavior, endedContactFor: UIKit.UIDynamicItem, _with: UIKit.UIDynamicItem): void;
    /**
     * Called when a collision between two dynamic items has ended.
     * @paramLabel _
     * @paramLabel beganContactFor
     * @paramLabel withBoundaryIdentifier
     * @paramLabel at
     */
    collisionBehavior<UICollisionBehaviorDelegate>(param1: UIKit.UICollisionBehavior, beganContactFor: UIKit.UIDynamicItem, withBoundaryIdentifier: Foundation.NSCopying, at: CoreFoundation.CGPoint): void;
    /**
     * Called when a collision between two dynamic items has ended.
     * @paramLabel _
     * @paramLabel endedContactFor
     * @paramLabel withBoundaryIdentifier
     */
    collisionBehavior<UICollisionBehaviorDelegate>(param1: UIKit.UICollisionBehavior, endedContactFor: UIKit.UIDynamicItem, withBoundaryIdentifier: Foundation.NSCopying): void;
}