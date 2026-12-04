import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction for customizing the behavior of Scribble on text input views, or for suppressing it entirely in specific cases.
 */
export class UIScribbleInteraction extends ObjectiveC.NSObject{
    /**
     * Creates a Scribble interaction that allows customizing the behavior of Scribble on text input views with the delegate you provide.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UIScribbleInteractionDelegate);
    /**
     * The object that acts as the delegate for this interaction and responds to Scribble events for text input views.
     */
    delegate: UIKit.UIScribbleInteractionDelegate
    /**
     * A Boolean value that indicates whether the user is actively writing in a text view.
     */
    isHandlingWriting: Swift.Bool
    /**
     * A Boolean value that indicates the user is likely to use Apple Pencil and handwriting instead of the keyboard to enter text.
     */
    static isPencilInputExpected: Swift.Bool
}