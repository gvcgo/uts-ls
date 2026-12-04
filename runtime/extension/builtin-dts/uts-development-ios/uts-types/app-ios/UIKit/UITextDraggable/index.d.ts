import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface that determines if a text view is a drag source.
 */
export interface UITextDraggable<UITextDraggable> extends UITextInput, UIKeyInput, UITextInputTraits, NSObjectProtocol{
    /**
     * A text drag delegate object for customizing the drag source behavior of a text view.
     */
    textDragDelegate: UIKit.UITextDragDelegate
    /**
     * The drag interaction object added by UIKit to the text view.
     */
    textDragInteraction: UIKit.UIDragInteraction
    /**
     * A Boolean value indicating whether at least one drag session for the text view is active.
     */
    isTextDragActive: Swift.Bool
    /**
     * The options for the text drag operation.
     */
    textDragOptions: UIKit.UITextDragOptions
}