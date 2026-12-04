import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A button that represents an action that a map template displays on the CarPlay screen.
 */
export class CPMapButton extends ObjectiveC.NSObject{
    /**
     * Creates a new map button.
     * @paramLabel handler
     */
    constructor(handler: (param0: (CarPlay.CPMapButton))=> void);
    /**
     * A Boolean value that enables and disables the map button.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value that hides and shows the map button.
     */
    isHidden: Swift.Bool
    /**
     * The image to display on the button.
     */
    image: UIKit.UIImage
    /**
     * The image to display when focus is on the button.
     */
    focusedImage: UIKit.UIImage
    /**
     * Creates a new map button.
     */
    constructor();
}