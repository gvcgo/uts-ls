import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Lets your app show a pass and prompt the user to add that pass to the pass library.
 */
export class PKAddPassesViewController extends UIKit.UIViewController{
    /**
     * Initializes and returns a newly created add-passes view controller with an array of passes.
     * @paramLabel pass
     */
    constructor(pass: PassKit.PKPass);
    /**
     * Initializes and returns a newly created add-passes view controller with an array of passes.
     * @paramLabel passes
     */
    constructor(passes: PassKit.PKPass[]);
    /**
     * Returns whether the device supports adding passes.
     */
    static canAddPasses(): Swift.Bool;
    /**
     * The view controller’s delegate.
     */
    delegate: PassKit.PKAddPassesViewControllerDelegate
    /**
     * Initializes and returns a newly created add-passes view controller with an array of passes.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes and returns a newly created add-passes view controller with an array of passes.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes and returns a newly created add-passes view controller with an array of passes.
     */
    constructor();
}