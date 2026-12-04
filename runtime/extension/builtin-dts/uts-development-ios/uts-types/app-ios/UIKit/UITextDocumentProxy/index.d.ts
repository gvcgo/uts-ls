import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that provides textual context to a custom keyboard.
 */
export interface UITextDocumentProxy<UITextDocumentProxy> extends UIKeyInput, UITextInputTraits, NSObjectProtocol{
    /**
     * Textual context before the insertion point in the current text input object.
     */
    documentContextBeforeInput: Swift.String
    /**
     * Textual context after the insertion point in the current text input object.
     */
    documentContextAfterInput: Swift.String
    /**
     * The currently selected text in the document.
     */
    selectedText: Swift.String
    /**
     * The text-input mode for the keyboard.
     */
    documentInputMode: UIKit.UITextInputMode
    /**
     * The unique identifier for the document.
     */
    documentIdentifier: Foundation.UUID
    /**
     * Moves the insertion point forward or backward in the current text input object.
     * @paramLabel byCharacterOffset
     */
    adjustTextPosition<UITextDocumentProxy>(byCharacterOffset: Swift.Int): void;
    /**
     * Inserts the provided text and marks it to indicate that it’s part of an active input session.
     * @paramLabel _
     * @paramLabel selectedRange
     */
    setMarkedText<UITextDocumentProxy>(param1: Swift.String, selectedRange: Foundation._NSRange): void;
    /**
     * Unmarks the currently marked text.
     */
    unmarkText<UITextDocumentProxy>(): void;
}