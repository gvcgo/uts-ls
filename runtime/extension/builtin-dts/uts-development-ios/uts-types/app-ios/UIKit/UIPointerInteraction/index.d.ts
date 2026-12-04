import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction that enables support for effects on a view or customizes the pointer’s appearance within a region of an app.
 */
export class UIPointerInteraction extends ObjectiveC.NSObject{
    /**
     * An object that responds to pointer movements.
     */
    delegate: UIKit.UIPointerInteractionDelegate
    /**
     * A Boolean value that indicates whether the pointer interaction is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * Initializes a pointer interaction object with a specified delegate object.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UIPointerInteractionDelegate);
    /**
     * Causes the interaction to update the pointer in response to an event.
     */
    invalidate(): void;
    /**
     * Initializes a pointer interaction object with a specified delegate object.
     */
    constructor();
}