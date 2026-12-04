import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A control that displays a color picker.
 */
export class UIColorWell extends UIKit.UIControl{
    /**
     * The title for the color picker.
     */
    title: Swift.String
    /**
     * A Boolean value that determines whether the color picker supports alpha values.
     */
    supportsAlpha: Swift.Bool
    /**
     * The selected color in the color picker.
     */
    selectedColor: UIKit.UIColor
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    constructor();
}