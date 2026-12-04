import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction to enable dragging of items from a view, employing a delegate to provide drag items and to respond to calls from the drag session.
 */
export class UIDragInteraction extends ObjectiveC.NSObject{
    /**
     * Initializes a drag interaction object with a custom delegate object.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UIDragInteractionDelegate);
    /**
     * An object that configures and controls a drag interaction.
     */
    delegate: UIKit.UIDragInteractionDelegate
    /**
     * A Boolean value that determines whether the interaction allows recognition of other gestures during the lift activity.
     */
    allowsSimultaneousRecognitionDuringLift: Swift.Bool
    /**
     * A Boolean value that specifies whether the drag interaction responds to touches and is allowed to participate in a drag activity.
     */
    isEnabled: Swift.Bool
    /**
     * A device-dependent Boolean value that indicates whether a newly-instantiated drag interaction is allowed to participate in a drag activity.
     */
    static isEnabledByDefault: Swift.Bool
}