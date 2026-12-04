import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The current text input mode.
 */
export class UITextInputMode extends ObjectiveC.NSObject{
    /**
     * The primary language, if any, of the input mode.
     */
    primaryLanguage: Swift.String
    /**
     * The active text-input modes.
     */
    static activeInputModes: UIKit.UITextInputMode[]
    constructor();
    /**
     * A notification that posts when the current input mode changes.
     */
    static currentInputModeDidChangeNotification: Foundation.NSNotification.Name
}