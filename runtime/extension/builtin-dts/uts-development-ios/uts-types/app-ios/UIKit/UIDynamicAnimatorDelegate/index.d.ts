import * as UIKit from 'UIKit';

/**
 * To respond to the pausing or resumption of UIKit dynamic animation, configure a custom class to adopt the 
 protocol. Then, in a dynamic animator (an instance of the 
 class), set the delegate to be an instance of your custom class.
 */
export interface UIDynamicAnimatorDelegate<UIDynamicAnimatorDelegate> extends NSObjectProtocol{
    /**
     * Called when a dynamic animator is about to resume the animations for its behaviors’ associated dynamic items.
     * @paramLabel _
     */
    dynamicAnimatorWillResume<UIDynamicAnimatorDelegate>(param1: UIKit.UIDynamicAnimator): void;
    /**
     * Called when a dynamic animator pauses the animations for its behaviors’ associated dynamic items.
     * @paramLabel _
     */
    dynamicAnimatorDidPause<UIDynamicAnimatorDelegate>(param1: UIKit.UIDynamicAnimator): void;
}