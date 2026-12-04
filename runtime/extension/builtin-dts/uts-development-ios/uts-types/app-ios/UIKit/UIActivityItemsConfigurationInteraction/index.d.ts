import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A structure that describes types of interactions.
 */
export class UIActivityItemsConfigurationInteraction{
    /**
     * Creates an activity items configuration interaction with the specified raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates an activity items configuration interaction with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The share interaction.
     */
    static share: UIKit.UIActivityItemsConfigurationInteraction
}