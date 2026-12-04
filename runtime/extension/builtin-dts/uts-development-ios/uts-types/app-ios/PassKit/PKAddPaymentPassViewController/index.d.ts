import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * Displays an interface that lets users add cards to Apple Pay from within your app.
 */
export class PKAddPaymentPassViewController extends UIKit.UIViewController{
    /**
     * Returns a Boolean value that indicates whether the app can add cards to Apple Pay.
     */
    static canAddPaymentPass(): Swift.Bool;
    /**
     * Returns an initialized add payment view controller object, using the provided configuration and delegate.
     * @paramLabel requestConfiguration
     * @paramLabel delegate
     */
    constructor(requestConfiguration: PassKit.PKAddPaymentPassRequestConfiguration, delegate: PassKit.PKAddPaymentPassViewControllerDelegate);
    /**
     * The object that acts as the delegate for the add payment view controller.
     */
    delegate: PassKit.PKAddPaymentPassViewControllerDelegate
    /**
     * Returns an initialized add payment view controller object, using the provided configuration and delegate.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Returns an initialized add payment view controller object, using the provided configuration and delegate.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns an initialized add payment view controller object, using the provided configuration and delegate.
     */
    constructor();
}