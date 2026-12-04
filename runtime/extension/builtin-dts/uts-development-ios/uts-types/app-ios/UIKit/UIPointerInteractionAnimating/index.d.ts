import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interface for modifying an interaction animation in coordination with the pointer effect animations.
 */
export interface UIPointerInteractionAnimating<UIPointerInteractionAnimating> extends NSObjectProtocol{
    /**
     * Adds the specified animation block to the animator.
     * @paramLabel _
     */
    addAnimations<UIPointerInteractionAnimating>(param1: (param0: void)=> void): void;
    /**
     * Adds the specified completion block to the animator.
     * @paramLabel _
     */
    addCompletion<UIPointerInteractionAnimating>(param1: (param0: (Swift.Bool))=> void): void;
}