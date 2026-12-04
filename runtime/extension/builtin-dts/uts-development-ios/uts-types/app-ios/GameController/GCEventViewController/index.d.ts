import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as GameController from 'GameController';
import * as Swift from 'Swift';

/**
 * A view controller that delivers input either from the responder chain to views, or from game controllers to profiles.
 */
export class GCEventViewController extends UIKit.UIViewController{
    /**
     * A Boolean value that indicates whether the system delivers game controller input to profile objects or to views using the responder chain.
     */
    controllerUserInteractionEnabled: Swift.Bool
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