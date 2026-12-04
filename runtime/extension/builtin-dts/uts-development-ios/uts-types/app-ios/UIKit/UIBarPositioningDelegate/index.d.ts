import * as UIKit from 'UIKit';

/**
 * A set of methods that support the positioning of a bar that conforms to the 
 protocol. 
 */
export interface UIBarPositioningDelegate<UIBarPositioningDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for the position of the specified bar in its new window.
     * @paramLabel for
     */
    position<UIBarPositioningDelegate>(_for: UIKit.UIBarPositioning): UIKit.UIBarPosition;
}