import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that prepares for and performs the visual transition between two view controllers.
 */
export class UIStoryboardSegue extends ObjectiveC.NSObject{
    /**
     * Creates a segue that calls a block to perform the segue transition.
     * @paramLabel identifier
     * @paramLabel source
     * @paramLabel destination
     * @paramLabel performHandler
     */
    constructor(identifier: Swift.String, source: UIKit.UIViewController, destination: UIKit.UIViewController, performHandler: (param0: void)=> void);
    /**
     * Creates a segue that calls a block to perform the segue transition.
     * @paramLabel identifier
     * @paramLabel source
     * @paramLabel destination
     */
    constructor(identifier: Swift.String, source: UIKit.UIViewController, destination: UIKit.UIViewController);
    /**
     * The identifier for the segue object.
     */
    identifier: Swift.String
    /**
     * The source view controller for the segue.
     */
    source: UIKit.UIViewController
    /**
     * The destination view controller for the segue.
     */
    destination: UIKit.UIViewController
    /**
     * Performs the visual transition for the segue.
     */
    perform(): void;
}