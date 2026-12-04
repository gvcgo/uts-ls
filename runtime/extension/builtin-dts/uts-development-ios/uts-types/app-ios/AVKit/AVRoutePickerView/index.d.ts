import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as AVKit from 'AVKit';

/**
 * A view that presents a list of nearby media receivers.
 */
export class AVRoutePickerView extends UIKit.UIView{
    /**
     * The delegate object for the route picker.
     */
    delegate: AVKit.AVRoutePickerViewDelegate
    /**
     * The view’s tint color when AirPlay is active.
     */
    activeTintColor: UIKit.UIColor
    /**
     * A Boolean value that indicates whether the route picker sorts video output devices to the top of the list.
     */
    prioritizesVideoDevices: Swift.Bool
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}