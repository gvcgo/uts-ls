import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A set of methods for interacting with the text input system and enabling features, such as autocorrect and multistage text input, in documents.
 */
export interface UITextInput<UITextInput> extends UIKeyInput, UITextInputTraits, NSObjectProtocol{
    /**
     * Returns the text in the specified range.
     * @paramLabel in
     */
    text<UITextInput>(_in: UIKit.UITextRange): Swift.String;
    /**
     * Replaces the text in a document that is in the specified range.
     * @paramLabel _
     * @paramLabel withText
     */
    replace<UITextInput>(param1: UIKit.UITextRange, withText: Swift.String): void;
    /**
     * The range of selected text in a document.
     */
    selectedTextRange: UIKit.UITextRange
    /**
     * The range of currently marked text in a document.
     */
    markedTextRange: UIKit.UITextRange
    /**
     * A dictionary of attributes that describes how to draw marked text.
     */
    markedTextStyle: 
    /**
     * Inserts the provided text and marks it to indicate that it is part of an active input session.
     * @paramLabel _
     * @paramLabel selectedRange
     */
    setMarkedText<UITextInput>(param1: Swift.String, selectedRange: Foundation._NSRange): void;
    /**
     * Unmarks the currently marked text.
     */
    unmarkText<UITextInput>(): void;
    /**
     * The text position for the beginning of a document.
     */
    beginningOfDocument: UIKit.UITextPosition
    /**
     * The text position for the end of a document.
     */
    endOfDocument: UIKit.UITextPosition
    /**
     * Returns the range between two text positions.
     * @paramLabel from
     * @paramLabel to
     */
    textRange<UITextInput>(from: UIKit.UITextPosition, to: UIKit.UITextPosition): UIKit.UITextRange;
    /**
     * Returns the position within a range of a document’s text that corresponds to the character offset from the start of that range.
     * @paramLabel from
     * @paramLabel offset
     */
    position<UITextInput>(from: UIKit.UITextPosition, offset: Swift.Int): UIKit.UITextPosition;
    /**
     * Returns the position within a range of a document’s text that corresponds to the character offset from the start of that range.
     * @paramLabel from
     * @paramLabel in
     * @paramLabel offset
     */
    position<UITextInput>(from: UIKit.UITextPosition, _in: UIKit.UITextLayoutDirection, offset: Swift.Int): UIKit.UITextPosition;
    /**
     * Returns how one text position compares to another text position.
     * @paramLabel _
     * @paramLabel to
     */
    compare<UITextInput>(param1: UIKit.UITextPosition, to: UIKit.UITextPosition): Foundation.ComparisonResult;
    /**
     * Returns the number of UTF-16 characters between one text position and another text position.
     * @paramLabel from
     * @paramLabel to
     */
    offset<UITextInput>(from: UIKit.UITextPosition, to: UIKit.UITextPosition): Swift.Int;
    /**
     * An input delegate that receives a notification when text changes or when the selection changes.
     */
    inputDelegate: UIKit.UITextInputDelegate
    /**
     * An input tokenizer that provides information about the granularity of text units.
     */
    tokenizer: UIKit.UITextInputTokenizer
    /**
     * Returns the position within a range of a document’s text that corresponds to the character offset from the start of that range.
     * @paramLabel within
     * @paramLabel farthestIn
     */
    position<UITextInput>(within: UIKit.UITextRange, farthestIn: UIKit.UITextLayoutDirection): UIKit.UITextPosition;
    /**
     * Returns the character or range of characters that is at a specified point in a document.
     * @paramLabel byExtending
     * @paramLabel in
     */
    characterRange<UITextInput>(byExtending: UIKit.UITextPosition, _in: UIKit.UITextLayoutDirection): UIKit.UITextRange;
    /**
     * Returns the base writing direction for a position in the text going in a certain direction.
     * @paramLabel for
     * @paramLabel in
     */
    baseWritingDirection<UITextInput>(_for: UIKit.UITextPosition, _in: UIKit.UITextStorageDirection): UIKit.NSWritingDirection;
    /**
     * Sets the base writing direction for a specified range of text in a document.
     * @paramLabel _
     * @paramLabel for
     */
    setBaseWritingDirection<UITextInput>(param1: UIKit.NSWritingDirection, _for: UIKit.UITextRange): void;
    /**
     * Returns the first rectangle that encloses a range of text in a document. 
     * @paramLabel for
     */
    firstRect<UITextInput>(_for: UIKit.UITextRange): CoreFoundation.CGRect;
    /**
     * Returns a rectangle to draw the caret at a specified insertion point.
     * @paramLabel for
     */
    caretRect<UITextInput>(_for: UIKit.UITextPosition): CoreFoundation.CGRect;
    /**
     * Returns an array of selection rects corresponding to the range of text.
     * @paramLabel for
     */
    selectionRects<UITextInput>(_for: UIKit.UITextRange): UIKit.UITextSelectionRect[];
    /**
     * Returns the position in a document that is closest to a specified point in a specified range. 
     * @paramLabel to
     */
    closestPosition<UITextInput>(to: CoreFoundation.CGPoint): UIKit.UITextPosition;
    /**
     * Returns the position in a document that is closest to a specified point in a specified range. 
     * @paramLabel to
     * @paramLabel within
     */
    closestPosition<UITextInput>(to: CoreFoundation.CGPoint, within: UIKit.UITextRange): UIKit.UITextPosition;
    /**
     * Returns the character or range of characters that is at a specified point in a document.
     * @paramLabel at
     */
    characterRange<UITextInput>(at: CoreFoundation.CGPoint): UIKit.UITextRange;
    /**
     * Asks whether to replace the text in the specified range. 
     * @paramLabel in
     * @paramLabel replacementText
     */
    shouldChangeText<UITextInput>(_in: UIKit.UITextRange, replacementText: Swift.String): Swift.Bool;
    /**
     * Returns a dictionary with properties that specify how to style the text at a certain location in a document.
     * @paramLabel at
     * @paramLabel in
     */
    textStyling<UITextInput>(at: UIKit.UITextPosition, _in: UIKit.UITextStorageDirection): ;
    /**
     * Returns the position within a range of a document’s text that corresponds to the character offset from the start of that range.
     * @paramLabel within
     * @paramLabel atCharacterOffset
     */
    position<UITextInput>(within: UIKit.UITextRange, atCharacterOffset: Swift.Int): UIKit.UITextPosition;
    /**
     * Returns the character offset of a position in a document’s text that falls within a specified range.
     * @paramLabel of
     * @paramLabel within
     */
    characterOffset<UITextInput>(of: UIKit.UITextPosition, within: UIKit.UITextRange): Swift.Int;
    /**
     * An affiliated view that provides a coordinate system for all geometric values in the protocol.
     */
    textInputView: UIKit.UIView
    /**
     * The desired location for the insertion point.
     */
    selectionAffinity: UIKit.UITextStorageDirection
    /**
     * Called when there is more than one interpretation of a spoken phrase in a dictation result.
     * @paramLabel _
     */
    insertDictationResult<UITextInput>(param1: UIKit.UIDictationPhrase[]): void;
    /**
     * Called when there is a pending dictation result.
     */
    dictationRecordingDidEnd<UITextInput>(): void;
    /**
     * Called when dictation ends, but recognition fails.
     */
    dictationRecognitionFailed<UITextInput>(): void;
    /**
     * Asks for the placeholder object to use while generating dictation results. 
     */
    insertDictationResultPlaceholder: any
    /**
     * Asks for the rectangle for displaying the dictation placeholder animation.
     * @paramLabel forDictationResultPlaceholder
     */
    frame<UITextInput>(forDictationResultPlaceholder: any): CoreFoundation.CGRect;
    /**
     * Tells the view that the specified placeholder object is unnecessary.
     * @paramLabel _
     * @paramLabel willInsertResult
     */
    removeDictationResultPlaceholder<UITextInput>(param1: any, willInsertResult: Swift.Bool): void;
    /**
     * @paramLabel _
     * @paramLabel alternatives
     * @paramLabel style
     */
    insertText<UITextInput>(param1: Swift.String, alternatives: Swift.String[], style: UIKit.UITextAlternativeStyle): void;
    /**
     * Inserts the provided styled text and marks it to indicate that it is part of an active input session.
     * @paramLabel _
     * @paramLabel selectedRange
     */
    setAttributedMarkedText<UITextInput>(param1: Foundation.NSAttributedString, selectedRange: Foundation._NSRange): void;
    /**
     * Inserts a placeholder object to reserve visual space during text input.
     * @paramLabel with
     */
    insertTextPlaceholder<UITextInput>(_with: CoreFoundation.CGSize): UIKit.UITextPlaceholder;
    /**
     * Removes a placeholder object from the text input view.
     * @paramLabel _
     */
    remove<UITextInput>(param1: UIKit.UITextPlaceholder): void;
    /**
     * Called at the beginning of the gesture that the system uses to manipulate the cursor. 
     * @paramLabel at
     */
    beginFloatingCursor<UITextInput>(at: CoreFoundation.CGPoint): void;
    /**
     * Called to move the floating cursor to a new location. 
     * @paramLabel at
     */
    updateFloatingCursor<UITextInput>(at: CoreFoundation.CGPoint): void;
    /**
     * Called at the end of the gesture that the system uses to manipulate the cursor. 
     */
    endFloatingCursor<UITextInput>(): void;
    /**
     * Asks the delegate for the menu to display for the given text range and actions the system provides.
     * @paramLabel for
     * @paramLabel suggestedActions
     */
    editMenu<UITextInput>(_for: UIKit.UITextRange, suggestedActions: UIKit.UIMenuElement[]): UIKit.UIMenu;
    /**
     * @paramLabel animator
     */
    willPresentEditMenu<UITextInput>(animator: UIKit.UIEditMenuInteractionAnimating): void;
    /**
     * @paramLabel animator
     */
    willDismissEditMenu<UITextInput>(animator: UIKit.UIEditMenuInteractionAnimating): void;
}