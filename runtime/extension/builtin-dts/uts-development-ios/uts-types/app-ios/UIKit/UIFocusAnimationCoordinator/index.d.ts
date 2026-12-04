import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A coordinator of focus-related animations during a focus update. 
 */
export class UIFocusAnimationCoordinator extends ObjectiveC.NSObject{
    /**
     * Specifies the animations to coordinate with the active focus animation.
     * @paramLabel _
     * @paramLabel completion
     */
    addCoordinatedAnimations(param1: (param0: void)=> void, completion: (param0: void)=> void): void;
    /**
     * Runs the specified set of animations together with the system animations for adding focus to an item.
     * @paramLabel _
     * @paramLabel completion
     */
    addCoordinatedFocusingAnimations(param1: (param0: (UIKit.UIFocusAnimationContext))=> void, completion: (param0: void)=> void): void;
    /**
     * Runs the specified set of animations together with the system animations for removing focus from an item.
     * @paramLabel _
     * @paramLabel completion
     */
    addCoordinatedUnfocusingAnimations(param1: (param0: (UIKit.UIFocusAnimationContext))=> void, completion: (param0: void)=> void): void;
    constructor();
}