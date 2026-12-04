import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An interface that an object implements to receive information about text interaction events.
 */
export interface UITextInteractionDelegate<UITextInteractionDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate whether the text interaction should begin.
     * @paramLabel _
     * @paramLabel at
     */
    interactionShouldBegin<UITextInteractionDelegate>(param1: UIKit.UITextInteraction, at: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Tells the delegate that the text interaction will begin.
     * @paramLabel _
     */
    interactionWillBegin<UITextInteractionDelegate>(param1: UIKit.UITextInteraction): void;
    /**
     * Tells the delegate that the text interaction ended.
     * @paramLabel _
     */
    interactionDidEnd<UITextInteractionDelegate>(param1: UIKit.UITextInteraction): void;
}