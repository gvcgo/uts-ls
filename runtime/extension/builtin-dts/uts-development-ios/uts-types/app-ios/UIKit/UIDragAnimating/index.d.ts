import * as UIKit from 'UIKit';

/**
 * The interface for providing custom animation alongside the system’s lift, drop, and cancellation animations.
 */
export interface UIDragAnimating<UIDragAnimating> extends NSObjectProtocol{
    /**
     * Adds an animation block for modifying a view animation while it’s running.
     * @paramLabel _
     */
    addAnimations<UIDragAnimating>(param1: (param0: void)=> void): void;
    /**
     * Adds an animation completion block to run when a view animation has ended.
     * @paramLabel _
     */
    addCompletion<UIDragAnimating>(param1: (param0: (UIKit.UIViewAnimatingPosition))=> void): void;
}