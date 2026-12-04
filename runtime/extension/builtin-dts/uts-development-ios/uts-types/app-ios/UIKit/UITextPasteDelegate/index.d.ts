import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The interface for handling pasting and dropping of text, using item providers.
 */
export interface UITextPasteDelegate<UITextPasteDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate if the paste or drop operation should be animated.
     * @paramLabel _
     * @paramLabel transform
     */
    textPasteConfigurationSupporting<UITextPasteDelegate>(param1: UIKit.UITextPasteConfigurationSupporting, transform: UIKit.UITextPasteItem): void;
    /**
     * Asks the delegate if the paste or drop operation should be animated.
     * @paramLabel _
     * @paramLabel combineItemAttributedStrings
     * @paramLabel for
     */
    textPasteConfigurationSupporting<UITextPasteDelegate>(param1: UIKit.UITextPasteConfigurationSupporting, combineItemAttributedStrings: Foundation.NSAttributedString[], _for: UIKit.UITextRange): Foundation.NSAttributedString;
    /**
     * Asks the delegate if the paste or drop operation should be animated.
     * @paramLabel _
     * @paramLabel performPasteOf
     * @paramLabel to
     */
    textPasteConfigurationSupporting<UITextPasteDelegate>(param1: UIKit.UITextPasteConfigurationSupporting, performPasteOf: Foundation.NSAttributedString, to: UIKit.UITextRange): UIKit.UITextRange;
    /**
     * Asks the delegate if the paste or drop operation should be animated.
     * @paramLabel _
     * @paramLabel shouldAnimatePasteOf
     * @paramLabel to
     */
    textPasteConfigurationSupporting<UITextPasteDelegate>(param1: UIKit.UITextPasteConfigurationSupporting, shouldAnimatePasteOf: Foundation.NSAttributedString, to: UIKit.UITextRange): Swift.Bool;
}