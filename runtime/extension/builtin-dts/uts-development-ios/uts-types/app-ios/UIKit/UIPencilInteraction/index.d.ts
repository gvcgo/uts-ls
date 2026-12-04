import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction that tells your app the user double-tapped their Apple Pencil.
 */
export class UIPencilInteraction extends ObjectiveC.NSObject{
    /**
     * The user’s preferred double-tap action, as specified in the Settings app.
     */
    static preferredTapAction: UIKit.UIPencilPreferredAction
    static prefersPencilOnlyDrawing: Swift.Bool
    /**
     * The object that handles the double-tap interactions the user makes on their Apple Pencil.
     */
    delegate: UIKit.UIPencilInteractionDelegate
    /**
     * A Boolean value that specifies whether the system reports double taps on Apple Pencil to your app.
     */
    isEnabled: Swift.Bool
    constructor();
}