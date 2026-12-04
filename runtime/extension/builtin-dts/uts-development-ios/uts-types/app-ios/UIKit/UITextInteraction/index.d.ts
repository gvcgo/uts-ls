import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * An interaction that provides text selection gestures and UI to custom text views.
 */
export class UITextInteraction extends ObjectiveC.NSObject{
    /**
     * The object that receives events from the text interaction.
     */
    delegate: UIKit.UITextInteractionDelegate
    /**
     * The object that interacts with the text input system.
     */
    textInput: 
    /**
     * The mode of the text interaction.
     */
    textInteractionMode: UIKit.UITextInteractionMode
    /**
     * The list of gestures that the text interaction adds to the view hierarchy.
     */
    gesturesForFailureRequirements: UIKit.UIGestureRecognizer[]
    /**
     * Creates a text interaction with the specified mode.
     * @paramLabel for
     */
    constructor(_for: UIKit.UITextInteractionMode);
    /**
     * Creates a text interaction with the specified mode.
     */
    constructor();
}