import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The methods for receiving editing-related messages for text view objects.
 */
export interface UITextViewDelegate<UITextViewDelegate> extends UIScrollViewDelegate, NSObjectProtocol{
    /**
     * Asks the delegate whether to begin editing in the specified text view.
     * @paramLabel _
     */
    textViewShouldBeginEditing<UITextViewDelegate>(param1: UIKit.UITextView): Swift.Bool;
    /**
     * Asks the delegate whether to stop editing in the specified text view. 
     * @paramLabel _
     */
    textViewShouldEndEditing<UITextViewDelegate>(param1: UIKit.UITextView): Swift.Bool;
    /**
     * Tells the delegate when editing of the specified text view begins.
     * @paramLabel _
     */
    textViewDidBeginEditing<UITextViewDelegate>(param1: UIKit.UITextView): void;
    /**
     * Tells the delegate when editing of the specified text view ends.
     * @paramLabel _
     */
    textViewDidEndEditing<UITextViewDelegate>(param1: UIKit.UITextView): void;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel shouldChangeTextIn
     * @paramLabel replacementText
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, shouldChangeTextIn: Foundation._NSRange, replacementText: Swift.String): Swift.Bool;
    /**
     * Tells the delegate when the user changes the text or attributes in the specified text view.
     * @paramLabel _
     */
    textViewDidChange<UITextViewDelegate>(param1: UIKit.UITextView): void;
    /**
     * Tells the delegate when the text selection changes in the specified text view.
     * @paramLabel _
     */
    textViewDidChangeSelection<UITextViewDelegate>(param1: UIKit.UITextView): void;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel shouldInteractWith
     * @paramLabel in
     * @paramLabel interaction
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, shouldInteractWith: Foundation.URL, _in: Foundation._NSRange, interaction: UIKit.UITextItemInteraction): Swift.Bool;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel shouldInteractWith
     * @paramLabel in
     * @paramLabel interaction
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, shouldInteractWith: UIKit.NSTextAttachment, _in: Foundation._NSRange, interaction: UIKit.UITextItemInteraction): Swift.Bool;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel shouldInteractWith
     * @paramLabel in
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, shouldInteractWith: Foundation.URL, _in: Foundation._NSRange): Swift.Bool;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel shouldInteractWith
     * @paramLabel in
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, shouldInteractWith: UIKit.NSTextAttachment, _in: Foundation._NSRange): Swift.Bool;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel editMenuForTextIn
     * @paramLabel suggestedActions
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, editMenuForTextIn: Foundation._NSRange, suggestedActions: UIKit.UIMenuElement[]): UIKit.UIMenu;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel willPresentEditMenuWith
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, willPresentEditMenuWith: UIKit.UIEditMenuInteractionAnimating): void;
    /**
     * Asks the delegate for the menu to display in the text view, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel willDismissEditMenuWith
     */
    textView<UITextViewDelegate>(param1: UIKit.UITextView, willDismissEditMenuWith: UIKit.UIEditMenuInteractionAnimating): void;
}