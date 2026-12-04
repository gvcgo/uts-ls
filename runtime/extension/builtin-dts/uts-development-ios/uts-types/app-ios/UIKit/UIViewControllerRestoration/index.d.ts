import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The methods that objects adopt so that they can act as a restoration class for view controllers during state restoration.
 */
export interface UIViewControllerRestoration<UIViewControllerRestoration>{
    /**
     * Requests the view controller that corresponds to the specified identifier information.
     * @paramLabel withRestorationIdentifierPath
     * @paramLabel coder
     */
}

export namespace UIViewControllerRestoration{
    export function viewController<UIViewControllerRestoration>(withRestorationIdentifierPath: Swift.String[], coder: Foundation.NSCoder): UIKit.UIViewController;
}