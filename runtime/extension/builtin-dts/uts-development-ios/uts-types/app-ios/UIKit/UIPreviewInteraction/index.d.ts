import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A class that registers a view to provide a custom user experience in response to 3D Touch interactions.
 */
export class UIPreviewInteraction extends ObjectiveC.NSObject{
    /**
     * Returns a newly initialized preview interaction for the specified view.
     * @paramLabel view
     */
    constructor(view: UIKit.UIView);
    /**
     * The view from which the preview interaction receives touch events.
     */
    view: UIKit.UIView
    /**
     * An object that acts as the delegate of the preview interaction.
     */
    delegate: UIKit.UIPreviewInteractionDelegate
    /**
     * Returns the location of the touch that started the interaction.
     * @paramLabel in
     */
    location(_in: UIKit.UICoordinateSpace): CoreFoundation.CGPoint;
    /**
     * Cancels the current preview interaction.
     */
    cancel(): void;
}