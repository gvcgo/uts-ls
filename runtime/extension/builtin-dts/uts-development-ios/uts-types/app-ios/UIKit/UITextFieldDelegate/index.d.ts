import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of optional methods to manage the editing and validation of text in a text field object.
 */
export interface UITextFieldDelegate<UITextFieldDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate whether to begin editing in the specified text field.
     * @paramLabel _
     */
    textFieldShouldBeginEditing<UITextFieldDelegate>(param1: UIKit.UITextField): Swift.Bool;
    /**
     * Tells the delegate when editing begins in the specified text field.
     * @paramLabel _
     */
    textFieldDidBeginEditing<UITextFieldDelegate>(param1: UIKit.UITextField): void;
    /**
     * Asks the delegate whether to stop editing in the specified text field. 
     * @paramLabel _
     */
    textFieldShouldEndEditing<UITextFieldDelegate>(param1: UIKit.UITextField): Swift.Bool;
    /**
     * Tells the delegate when editing stops for the specified text field.
     * @paramLabel _
     */
    textFieldDidEndEditing<UITextFieldDelegate>(param1: UIKit.UITextField): void;
    /**
     * Tells the delegate when editing stops for the specified text field.
     * @paramLabel _
     * @paramLabel reason
     */
    textFieldDidEndEditing<UITextFieldDelegate>(param1: UIKit.UITextField, reason: UIKit.UITextField.DidEndEditingReason): void;
    /**
     * Asks the delegate for the menu to display in the text field, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel shouldChangeCharactersIn
     * @paramLabel replacementString
     */
    textField<UITextFieldDelegate>(param1: UIKit.UITextField, shouldChangeCharactersIn: Foundation._NSRange, replacementString: Swift.String): Swift.Bool;
    /**
     * Tells the delegate when the text selection changes in the specified text field.
     * @paramLabel _
     */
    textFieldDidChangeSelection<UITextFieldDelegate>(param1: UIKit.UITextField): void;
    /**
     * Asks the delegate whether to remove the text field’s current contents.
     * @paramLabel _
     */
    textFieldShouldClear<UITextFieldDelegate>(param1: UIKit.UITextField): Swift.Bool;
    /**
     * Asks the delegate whether to process the pressing of the Return button for the text field.
     * @paramLabel _
     */
    textFieldShouldReturn<UITextFieldDelegate>(param1: UIKit.UITextField): Swift.Bool;
    /**
     * Asks the delegate for the menu to display in the text field, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel editMenuForCharactersIn
     * @paramLabel suggestedActions
     */
    textField<UITextFieldDelegate>(param1: UIKit.UITextField, editMenuForCharactersIn: Foundation._NSRange, suggestedActions: UIKit.UIMenuElement[]): UIKit.UIMenu;
    /**
     * Asks the delegate for the menu to display in the text field, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel willPresentEditMenuWith
     */
    textField<UITextFieldDelegate>(param1: UIKit.UITextField, willPresentEditMenuWith: UIKit.UIEditMenuInteractionAnimating): void;
    /**
     * Asks the delegate for the menu to display in the text field, based on the text range and actions the system provides.
     * @paramLabel _
     * @paramLabel willDismissEditMenuWith
     */
    textField<UITextFieldDelegate>(param1: UIKit.UITextField, willDismissEditMenuWith: UIKit.UIEditMenuInteractionAnimating): void;
}