import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods that defines features for keyboard input to a text object.
 */
export interface UITextInputTraits<UITextInputTraits> extends NSObjectProtocol{
    /**
     * The autocapitalization style for the text object.
     */
    autocapitalizationType: UIKit.UITextAutocapitalizationType
    /**
     * The autocorrection style for the text object.
     */
    autocorrectionType: UIKit.UITextAutocorrectionType
    /**
     * The spell-checking style for the text object.
     */
    spellCheckingType: UIKit.UITextSpellCheckingType
    /**
     * The configuration state for smart quotes.
     */
    smartQuotesType: UIKit.UITextSmartQuotesType
    /**
     * The configuration state for smart dashes. 
     */
    smartDashesType: UIKit.UITextSmartDashesType
    /**
     * The configuration state for the smart insertion and deletion of space characters.
     */
    smartInsertDeleteType: UIKit.UITextSmartInsertDeleteType
    /**
     * The keyboard type for the text object.
     */
    keyboardType: UIKit.UIKeyboardType
    /**
     * The appearance style of the keyboard for the text object.
     */
    keyboardAppearance: UIKit.UIKeyboardAppearance
    /**
     * The visible title of the Return key.
     */
    returnKeyType: UIKit.UIReturnKeyType
    /**
     * A Boolean value that indicates whether the system automatically enables the Return key when the user is enters text. 
     */
    enablesReturnKeyAutomatically: Swift.Bool
    /**
     * A Boolean value that indicates whether a text object disables copying, and in some cases, prevents recording/broadcasting and also hides the text.
     */
    isSecureTextEntry: Swift.Bool
    /**
     * The semantic meaning for a text input area.
     */
    textContentType: UIKit.UITextContentType
    /**
     * Requirements for passwords for your service to ensure iOS can generate compatible passwords for users.
     */
    passwordRules: UIKit.UITextInputPasswordRules
}