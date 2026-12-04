import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods a responder uses to implement simple text entry.
 */
export interface UIKeyInput<UIKeyInput> extends UITextInputTraits, NSObjectProtocol{
    /**
     * A Boolean value that indicates whether the text-entry object has any text.
     */
    hasText: Swift.Bool
    /**
     * Inserts a character into the displayed text.
     * @paramLabel _
     */
    insertText<UIKeyInput>(param1: Swift.String): void;
    /**
     * Deletes a character from the displayed text.
     */
    deleteBackward<UIKeyInput>(): void;
}