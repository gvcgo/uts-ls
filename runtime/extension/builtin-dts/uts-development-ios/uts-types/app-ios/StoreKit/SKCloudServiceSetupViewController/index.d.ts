import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as StoreKit from 'StoreKit';

/**
 * A view controller that helps users perform setup for a cloud service, like an Apple Music subscription.
 */
export class SKCloudServiceSetupViewController extends UIKit.UIViewController{
    /**
     * The cloud service view controller's delegate.
     */
    delegate: StoreKit.SKCloudServiceSetupViewControllerDelegate
    /**
     * Loads the cloud service setup view with the specified options.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    load(options: , completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Loads the cloud service setup view with the specified options.
     * @paramLabel options
     */
    load(options: ): Swift.Bool;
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