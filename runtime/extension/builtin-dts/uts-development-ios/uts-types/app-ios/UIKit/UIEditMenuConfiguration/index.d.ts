import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An object containing the configuration details for the menu your app presents in response to an edit menu interaction.
 */
export class UIEditMenuConfiguration extends ObjectiveC.NSObject{
    /**
     * The source location of the interaction.
     */
    sourcePoint: CoreFoundation.CGPoint
    /**
     * The preferred direction the arrow of the edit menu is pointing.
     */
    preferredArrowDirection: UIKit.UIEditMenuArrowDirection
    /**
     * The unique identifier for this configuration object.
     */
    identifier: Swift.AnyHashable
    /**
     * Initializes a new configuration with the source location you specify.
     * @paramLabel identifier
     * @paramLabel sourcePoint
     */
    constructor(identifier: Swift.AnyHashable, sourcePoint: CoreFoundation.CGPoint);
}