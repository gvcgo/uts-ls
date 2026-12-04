import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that informs your app about user interaction with the color picker.
 */
export class UIColorPickerViewController extends UIKit.UIViewController{
    /**
     * A view controller that handles the delegate actions.
     */
    delegate: UIKit.UIColorPickerViewControllerDelegate
    /**
     * The color selected by the user.
     */
    selectedColor: UIKit.UIColor
    /**
     * A Boolean value that enables alpha value control.
     */
    supportsAlpha: Swift.Bool
    /**
     * Creates a color picker view controller.
     */
    constructor();
    /**
     * Creates a color picker view controller.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}