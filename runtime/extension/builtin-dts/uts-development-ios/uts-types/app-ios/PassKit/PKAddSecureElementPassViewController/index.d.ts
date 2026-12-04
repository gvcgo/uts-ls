import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * A view controller that manages the addition of secure element payment passes.
 */
export class PKAddSecureElementPassViewController extends UIKit.UIViewController{
    /**
     * Returns a Boolean value that indicates whether PassKit can create a Secure Element pass using the specified configuration.
     * @paramLabel configuration
     */
    static canAddSecureElementPass(configuration: PassKit.PKAddSecureElementPassConfiguration): Swift.Bool;
    /**
     * Creates a view controller using the specified pass configuration.
     * @paramLabel configuration
     * @paramLabel delegate
     */
    constructor(configuration: PassKit.PKAddSecureElementPassConfiguration, delegate: PassKit.PKAddSecureElementPassViewControllerDelegate);
    /**
     * An object that acts as the view controller’s delegate.
     */
    delegate: PassKit.PKAddSecureElementPassViewControllerDelegate
    /**
     * Creates a view controller using the specified pass configuration.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a view controller using the specified pass configuration.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a view controller using the specified pass configuration.
     */
    constructor();
}