import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export class UIIndirectScribbleInteraction<Delegate> extends ObjectiveC.NSObject{
    /**
     * The view for the interaction.
     */
    view: UIKit.UIView
    /**
     * The delegate for the interaction, to supply and customize writable elements in the interaction’s view.
     */
    delegate: Delegate
    /**
     * Tells the delegate when an interaction is about to move to a new view.
     * @paramLabel to
     */
    willMove<Delegate>(to: UIKit.UIView): void;
    /**
     * Tells the delegate when an interaction moves to a new view.
     * @paramLabel to
     */
    didMove<Delegate>(to: UIKit.UIView): void;
    /**
     * Creates an indirect Scribble interaction item with the specified delegate.
     * @paramLabel delegate
     */
    constructor<Delegate>(delegate: Delegate);
    /**
     * A Boolean value that indicates whether the user is actively writing.
     */
    isHandlingWriting: Swift.Bool
}