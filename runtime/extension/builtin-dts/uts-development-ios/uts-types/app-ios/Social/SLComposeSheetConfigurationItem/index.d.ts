import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Social from 'Social';

/**
 * An object that provides additional configuration details to use when configuring a composition interface.
 */
export class SLComposeSheetConfigurationItem extends ObjectiveC.NSObject{
    /**
     * Returns a configuration item.
     */
    constructor();
    /**
     * The name of the configuration item stored as a localized string.
     */
    title: Swift.String
    /**
     * The current value or setting of the configuration item.
     */
    value: Swift.String
    /**
     * A Boolean value that indicates whether the configuration item’s value is ready for display.
     */
    valuePending: Swift.Bool
    /**
     * A custom tap handler block that handles user interaction with a configuration item.
     */
    tapHandler: Social.SLComposeSheetConfigurationItemTapHandler
}