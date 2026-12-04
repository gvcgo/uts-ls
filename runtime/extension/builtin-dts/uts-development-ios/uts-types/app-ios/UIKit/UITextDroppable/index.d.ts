import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The interface that determines if a text view is a drop destination.
 */
export interface UITextDroppable<UITextDroppable> extends UITextPasteConfigurationSupporting, UIPasteConfigurationSupporting, NSObjectProtocol, UITextInput, UIKeyInput, UITextInputTraits{
    /**
     * The text drop delegate for interacting with a drop activity in the text view.
     */
    textDropDelegate: UIKit.UITextDropDelegate
    /**
     * The drop interaction object added by UIKit to the text view.
     */
    textDropInteraction: UIKit.UIDropInteraction
    /**
     * A Boolean value that indicates whether the text view has at least one active drop session.
     */
    isTextDropActive: Swift.Bool
}