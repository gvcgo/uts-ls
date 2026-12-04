import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A specific type of segue for presenting content in a popover.
 */
export class UIStoryboardPopoverSegue extends UIKit.UIStoryboardSegue{
    /**
     * The popover controller used to display the destination view controller. 
     */
    popoverController: UIKit.UIPopoverController
    /**
     * @paramLabel identifier
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel performHandler
     */
    constructor(identifier: Swift.String, source: UIKit.UIViewController, destination: UIKit.UIViewController, performHandler: (param0: void)=> void);
    /**
     * @paramLabel identifier
     * @paramLabel source
     * @paramLabel destination
     */
    constructor(identifier: Swift.String, source: UIKit.UIViewController, destination: UIKit.UIViewController);
}