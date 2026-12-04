import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * A button that displays an image and invokes a handler when the user taps it.
 */
export class CPButton extends ObjectiveC.NSObject{
    /**
     * Creates a button that displays an image and invokes a handler when the user taps it.
     * @paramLabel image
     * @paramLabel handler
     */
    constructor(image: UIKit.UIImage, handler: (param0: (CarPlay.CPButton))=> void);
    /**
     * The button’s image.
     */
    image: UIKit.UIImage
    /**
     * The button’s title.
     */
    title: Swift.String
    /**
     * A Boolean value that determines whether the button is in an enabled state.
     */
    isEnabled: Swift.Bool
}