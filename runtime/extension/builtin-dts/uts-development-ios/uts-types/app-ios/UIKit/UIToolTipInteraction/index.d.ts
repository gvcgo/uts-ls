import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interaction object that makes it possible to show a tooltip when hovering a pointer over a view or control.
 */
export class UIToolTipInteraction extends ObjectiveC.NSObject{
    /**
     * An object that provides text that a tooltip displays instead of the default text.
     */
    delegate: UIKit.UIToolTipInteractionDelegate
    /**
     * A Boolean value that indicates whether the tooltip interaction is in the enabled state.
     */
    isEnabled: Swift.Bool
    /**
     * The text that appears in a tooltip by default.
     */
    defaultToolTip: Swift.String
    /**
     * Creates a tooltip interaction object and sets the default tooltip text.
     */
    constructor();
    /**
     * Creates a tooltip interaction object and sets the default tooltip text.
     * @paramLabel defaultToolTip
     */
    constructor(defaultToolTip: Swift.String);
}