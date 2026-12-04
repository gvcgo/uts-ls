import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction to enable dropping of items onto a view, employing a delegate to instantiate objects and respond to calls from the drop session.
 */
export class UIDropInteraction extends ObjectiveC.NSObject{
    /**
     * Initializes a drop interaction object with a custom delegate object.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UIDropInteractionDelegate);
    /**
     * An object that configures and controls a drop interaction.
     */
    delegate: UIKit.UIDropInteractionDelegate
    /**
     * A Boolean value that specifies whether the drop interaction handles more than one simultaneous drop session.
     */
    allowsSimultaneousDropSessions: Swift.Bool
}