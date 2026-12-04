import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A menu item button displayed on a grid template.
 */
export class CPGridButton extends ObjectiveC.NSObject{
    /**
     * Creates a grid button with the specified title variants, image, and action handler.
     * @paramLabel titleVariants
     * @paramLabel image
     * @paramLabel handler
     */
    constructor(titleVariants: Swift.String[], image: UIKit.UIImage, handler: (param0: (CarPlay.CPGridButton))=> void);
    /**
     * A Boolean value that enables and disables the grid button.
     */
    isEnabled: Swift.Bool
    /**
     * The image displayed on the button.
     */
    image: UIKit.UIImage
    /**
     * An array of title variants for the button.
     */
    titleVariants: Swift.String[]
}