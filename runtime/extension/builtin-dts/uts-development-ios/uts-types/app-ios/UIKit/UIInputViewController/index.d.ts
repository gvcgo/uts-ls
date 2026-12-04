import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The primary view controller for a custom keyboard app extension.
 */
export class UIInputViewController extends UIKit.UIViewController{
    /**
     * The primary view for the input view controller.
     */
    inputView: UIKit.UIInputView
    /**
     * A proxy to the text input object that the custom keyboard is interacting with.
     */
    textDocumentProxy: UIKit.UITextDocumentProxy
    /**
     * The primary language for a custom keyboard.
     */
    primaryLanguage: Swift.String
    /**
     * A Boolean value that indicates whether the keyboard has a dictation key.
     */
    hasDictationKey: Swift.Bool
    /**
     * A Boolean value that indicates whether the keyboard has full access. 
     */
    hasFullAccess: Swift.Bool
    /**
     * A Boolean value that indicates whether the keyboard must display an input switcher key.
     */
    needsInputModeSwitchKey: Swift.Bool
    /**
     * Dismisses the custom keyboard from the screen.
     */
    dismissKeyboard(): void;
    /**
     * Switches to the next keyboard in the list of user-enabled keyboards.
     */
    advanceToNextInputMode(): void;
    /**
     * Supports interaction with the list of user-enabled keyboards.
     * @paramLabel from
     * @paramLabel with
     */
    handleInputModeList(from: UIKit.UIView, _with: UIKit.UIEvent): void;
    /**
     * Obtains a supplementary lexicon of term pairs in a custom keyboard.
     * @paramLabel completion
     */
    requestSupplementaryLexicon(completion: (param0: (UIKit.UILexicon))=> void): void;
    /**
     * Obtains a supplementary lexicon of term pairs in a custom keyboard.
     */
    requestSupplementaryLexicon(): UIKit.UILexicon;
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}