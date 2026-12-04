import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreAudioKit from 'CoreAudioKit';

/**
 * A view controller that displays nearby Bluetooth-based MIDI peripherals.
 */
export class CABTMIDICentralViewController extends UIKit.UITableViewController{
    /**
     * @paramLabel style
     */
    constructor(style: UIKit.UITableView.Style);
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}