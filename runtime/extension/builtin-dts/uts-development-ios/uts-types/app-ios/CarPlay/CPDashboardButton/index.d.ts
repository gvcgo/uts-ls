import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A shortcut button for placement on the CarPlay Dashboard.
 */
export class CPDashboardButton extends ObjectiveC.NSObject{
    /**
     * Creates a dashboard button that displays a title, an optional subtitle, and an image.
     * @paramLabel titleVariants
     * @paramLabel subtitleVariants
     * @paramLabel image
     * @paramLabel handler
     */
    constructor(titleVariants: Swift.String[], subtitleVariants: Swift.String[], image: UIKit.UIImage, handler: (param0: (CarPlay.CPDashboardButton))=> void);
    /**
     * The image the button displays.
     */
    image: UIKit.UIImage
    /**
     * The array of title variants for the button.
     */
    titleVariants: Swift.String[]
    /**
     * The array of subtitle variants for the button.
     */
    subtitleVariants: Swift.String[]
}