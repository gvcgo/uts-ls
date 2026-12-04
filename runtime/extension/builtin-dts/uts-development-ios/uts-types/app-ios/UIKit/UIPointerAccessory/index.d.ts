export * from "./Position"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants that describe accessories to display alongside the primary pointer.
 */
export class UIPointerAccessory extends ObjectiveC.NSObject{
    /**
     * The position of the accessory relative to the primary pointer.
     */
    position: UIKit.__UIPointerAccessoryPosition
    /**
     * A Boolean value that indicates whether the system rotates the accessory to match its angle.
     */
    orientationMatchesAngle: Swift.Bool
    /**
     * Creates a pointer accessory with the specified shape and position.
     * @paramLabel _
     * @paramLabel position
     */
    constructor(param1: UIKit.UIPointerShape, position: UIKit.UIPointerAccessory.Position);
    /**
     * Creates a pointer accessory with an arrow shape at the specified position.
     * @paramLabel _
     */
    static arrow(param1: UIKit.UIPointerAccessory.Position): UIPointerAccessory;
    /**
     * The shape of the accessory.
     */
    shape: UIKit.UIPointerShape
}