import * as UIKit from 'UIKit';

/**
 * An intermediary between a document and the text input system.
 */
export interface UITextInputDelegate<UITextInputDelegate> extends NSObjectProtocol{
    /**
     * Tells the input delegate when the selection is about to change in the document.
     * @paramLabel _
     */
    selectionWillChange<UITextInputDelegate>(param1: UIKit.UITextInput): void;
    /**
     * Tells the input delegate when the selection has changed in the document.
     * @paramLabel _
     */
    selectionDidChange<UITextInputDelegate>(param1: UIKit.UITextInput): void;
    /**
     * Tells the input delegate when text is about to change in the document.
     * @paramLabel _
     */
    textWillChange<UITextInputDelegate>(param1: UIKit.UITextInput): void;
    /**
     * Tells the input delegate when text has changed in the document.
     * @paramLabel _
     */
    textDidChange<UITextInputDelegate>(param1: UIKit.UITextInput): void;
}