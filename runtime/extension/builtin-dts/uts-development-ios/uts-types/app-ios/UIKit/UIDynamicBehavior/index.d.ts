import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An object that confers a behavioral configuration on one or more dynamic items, for their participation in 2D animation.
 */
export class UIDynamicBehavior extends ObjectiveC.NSObject{
    /**
     * Adds a dynamic behavior, as a child, to a custom dynamic behavior.
     * @paramLabel _
     */
    addChildBehavior(param1: UIKit.UIDynamicBehavior): void;
    /**
     * Removes a child dynamic behavior from a custom dynamic behavior.
     * @paramLabel _
     */
    removeChildBehavior(param1: UIKit.UIDynamicBehavior): void;
    /**
     * Returns the array of dynamic behaviors that are children of a custom dynamic behavior.
     */
    childBehaviors: UIKit.UIDynamicBehavior[]
    /**
     * The block you want to execute during dynamic animation.
     */
    action: (param0: void)=> void
    /**
     * Called when the dynamic behavior is added to, or removed from, a dynamic animator.
     * @paramLabel to
     */
    willMove(to: UIKit.UIDynamicAnimator): void;
    /**
     * The dynamic animator that the dynamic behavior is associated with.
     */
    dynamicAnimator: UIKit.UIDynamicAnimator
    constructor();
}