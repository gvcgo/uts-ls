export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * An object that tracks the selection of multiple items using pointer-based input.
 */
export class UIBandSelectionInteraction extends ObjectiveC.NSObject{
    /**
     * A Boolean value that specifies whether the object is ready to detect interactions.
     */
    isEnabled: Swift.Bool
    /**
     * The current state of the interaction object.
     */
    state: UIKit.UIBandSelectionInteraction.State
    /**
     * The pressed modifier keys at the start of the interaction.
     */
    initialModifierFlags: UIKit.UIKeyModifierFlags
    /**
     * The handler that determines whether to start a band selection interaction.
     */
    shouldBeginHandler: (param0: [UIKit.UIBandSelectionInteraction, CoreFoundation.CGPoint])=> Swift.Bool
    /**
     * Creates a new band selection interaction object with the provided handler code.
     * @paramLabel _
     */
    constructor(param1: (param0: (UIKit.UIBandSelectionInteraction))=> void);
    /**
     * The selection rectangle for an in-progress interaction.
     */
    selectionRect: CoreFoundation.CGRect
}