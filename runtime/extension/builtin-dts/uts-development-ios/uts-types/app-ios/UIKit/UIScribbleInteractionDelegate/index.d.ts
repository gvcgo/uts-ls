import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * Methods for customizing or suppressing Scribble behavior within text input views.
 */
export interface UIScribbleInteractionDelegate<UIScribbleInteractionDelegate> extends NSObjectProtocol{
    /**
     * Returns a Boolean value that indicates whether the delegate should allow writing at a specific location in the view.
     * @paramLabel _
     * @paramLabel shouldBeginAt
     */
    scribbleInteraction<UIScribbleInteractionDelegate>(param1: UIKit.UIScribbleInteraction, shouldBeginAt: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Tells the delegate to delay focusing the text input view.
     * @paramLabel _
     */
    scribbleInteractionShouldDelayFocus<UIScribbleInteractionDelegate>(param1: UIKit.UIScribbleInteraction): Swift.Bool;
    /**
     * Informs the delegate when the user begins writing in the view.
     * @paramLabel _
     */
    scribbleInteractionWillBeginWriting<UIScribbleInteractionDelegate>(param1: UIKit.UIScribbleInteraction): void;
    /**
     * Informs the delegate that the user stops writing in the view, after Scribble transcribes and enters the last word.
     * @paramLabel _
     */
    scribbleInteractionDidFinishWriting<UIScribbleInteractionDelegate>(param1: UIKit.UIScribbleInteraction): void;
}