export * from "./Type"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CarPlay from 'CarPlay';

/**
 * A button for placement in a navigation bar.
 */
export class CPBarButton extends ObjectiveC.NSObject{
    /**
     * Creates a bar button that displays a text label.
     * @paramLabel image
     * @paramLabel handler
     */
    constructor(image: UIKit.UIImage, handler: (param0: (CarPlay.CPBarButton))=> void);
    /**
     * Creates a bar button that displays a text label.
     * @paramLabel title
     * @paramLabel handler
     */
    constructor(title: Swift.String, handler: (param0: (CarPlay.CPBarButton))=> void);
    /**
     * A Boolean value that enables and disables the bar button.
     */
    isEnabled: Swift.Bool
    /**
     * The style to use when displaying the button.
     */
    buttonStyle: CarPlay.CPBarButtonStyle
    /**
     * The image displayed on the bar button.
     */
    image: UIKit.UIImage
    /**
     * The title displayed on the bar button.
     */
    title: Swift.String
    /**
     * Creates a bar button that displays a text label.
     * @paramLabel type
     * @paramLabel handler
     */
    constructor(type: CarPlay.CPBarButton., handler: (param0: (CarPlay.CPBarButton))=> void);
    /**
     * The display type for the bar button.
     */
    buttonType: CarPlay.CPBarButton.
}