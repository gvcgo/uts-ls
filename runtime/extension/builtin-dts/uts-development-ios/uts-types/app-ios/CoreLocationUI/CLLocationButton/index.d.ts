import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreLocationUI from 'CoreLocationUI';

/**
 * A button that grants one-time location authorization.
 */
export class CLLocationButton extends UIKit.UIControl{
    /**
     * The style of the location arrow icon on the button.
     */
    icon: CoreLocationUI.CLLocationButtonIcon
    /**
     * The text of the button label. 
     */
    label: CoreLocationUI.CLLocationButtonLabel
    /**
     * The font size of the text on the button.
     */
    fontSize: CoreGraphics.CGFloat
    /**
     * The corner radius of the button.
     */
    cornerRadius: CoreGraphics.CGFloat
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