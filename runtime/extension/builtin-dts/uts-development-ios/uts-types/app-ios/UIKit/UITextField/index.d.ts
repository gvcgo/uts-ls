export * from "./DidEndEditingReason"
export * from "./ViewMode"
export * from "./BorderStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that displays an editable text area in your interface.
 */
export class UITextField extends UIKit.UIControl{
    /**
     * The text that the text field displays. 
     */
    text: Swift.String
    /**
     * The styled text that the text field displays.
     */
    attributedText: Foundation.NSAttributedString
    /**
     * The color of the text.
     */
    textColor: UIKit.UIColor
    /**
     * The font of the text. 
     */
    font: UIKit.UIFont
    /**
     * The technique for aligning the text.
     */
    textAlignment: UIKit.NSTextAlignment
    /**
     * The border style for the text field.
     */
    borderStyle: UIKit.UITextField.BorderStyle
    /**
     * The default attributes to apply to the text.
     */
    defaultTextAttributes: 
    /**
     * The string that displays when there is no other text in the text field.
     */
    placeholder: Swift.String
    /**
     * The styled string that displays when there is no other text in the text field.
     */
    attributedPlaceholder: Foundation.NSAttributedString
    /**
     * A Boolean value that determines whether the text field removes old text when editing begins.
     */
    clearsOnBeginEditing: Swift.Bool
    /**
     * A Boolean value that indicates whether to reduce the font size to fit the text string into the text field’s bounding rectangle.
     */
    adjustsFontSizeToFitWidth: Swift.Bool
    /**
     * The size of the smallest permissible font when drawing the text field’s text. 
     */
    minimumFontSize: CoreGraphics.CGFloat
    /**
     * The text field’s delegate.
     */
    delegate: UIKit.UITextFieldDelegate
    /**
     * The image that represents the background appearance of the text field when it is in an enabled state. 
     */
    background: UIKit.UIImage
    /**
     * The image that represents the background appearance of the text field when it is in a disabled state.
     */
    disabledBackground: UIKit.UIImage
    /**
     * A Boolean value that indicates whether the text field is currently in edit mode. 
     */
    isEditing: Swift.Bool
    /**
     * A Boolean value that determines whether the user can edit the attributes of the text in the text field.
     */
    allowsEditingTextAttributes: Swift.Bool
    /**
     * The attributes to apply to new text that the user enters.
     */
    typingAttributes: 
    /**
     * A mode that controls when the standard Clear button appears in the text field.
     */
    clearButtonMode: UIKit.UITextField.ViewMode
    /**
     * The overlay view that displays on the left (or leading) side of the text field.
     */
    leftView: UIKit.UIView
    /**
     * A mode that controls when the left overlay view appears in the text field.
     */
    leftViewMode: UIKit.UITextField.ViewMode
    /**
     * The overlay view that displays on the right (or trailing) side of the text field.
     */
    rightView: UIKit.UIView
    /**
     * A mode that controls when the right overlay view appears in the text field.
     */
    rightViewMode: UIKit.UITextField.ViewMode
    /**
     * Returns the text field’s border rectangle. 
     * @paramLabel forBounds
     */
    borderRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the text field’s text.
     * @paramLabel forBounds
     */
    textRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the text field’s placeholder text.
     * @paramLabel forBounds
     */
    placeholderRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the rectangle for displaying editable text.
     * @paramLabel forBounds
     */
    editingRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the built-in Clear button. 
     * @paramLabel forBounds
     */
    clearButtonRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle of the text field’s left overlay view. 
     * @paramLabel forBounds
     */
    leftViewRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing location of the text field’s right overlay view. 
     * @paramLabel forBounds
     */
    rightViewRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Draws the text field’s text in the specified rectangle.
     * @paramLabel in
     */
    drawText(_in: CoreFoundation.CGRect): void;
    /**
     * Draws the text field’s placeholder text in the specified rectangle.
     * @paramLabel in
     */
    drawPlaceholder(_in: CoreFoundation.CGRect): void;
    /**
     * The custom input view to display when the text field becomes the first responder. 
     */
    inputView: UIKit.UIView
    /**
     * The custom accessory view to display when the text field becomes the first responder.
     */
    inputAccessoryView: UIKit.UIView
    /**
     * A Boolean value that determines whether inserting text replaces the previous contents.
     */
    clearsOnInsertion: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    constructor();
    /**
     * A notification that alerts observers when an editing session begins in a text field. 
     */
    static textDidBeginEditingNotification: Foundation.NSNotification.Name
    /**
     * A notification that alerts observers when the editing session ends for a text field. 
     */
    static textDidEndEditingNotification: Foundation.NSNotification.Name
    /**
     * A notification that alerts observers when the text in a text field changes. 
     */
    static textDidChangeNotification: Foundation.NSNotification.Name
    /**
     * A key that indicates the reason for ending editing in a text field.
     */
    static didEndEditingReasonUserInfoKey: Swift.String
    interactionState: any
}