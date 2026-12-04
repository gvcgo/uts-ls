import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * An object that presents a sheet that prompts the user to authorize a payment request. 
 */
export class PKPaymentAuthorizationViewController extends UIKit.UIViewController{
    /**
     * Returns whether the user can make payments using a card from the specified network with the specified capabilities.
     */
    static canMakePayments(): Swift.Bool;
    /**
     * Returns whether the user can make payments using a card from the specified network with the specified capabilities.
     * @paramLabel usingNetworks
     */
    static canMakePayments(usingNetworks: PassKit.PKPaymentNetwork[]): Swift.Bool;
    /**
     * Returns whether the user can make payments using a card from the specified network with the specified capabilities.
     * @paramLabel usingNetworks
     * @paramLabel capabilities
     */
    static canMakePayments(usingNetworks: PassKit.PKPaymentNetwork[], capabilities: PassKit.PKMerchantCapability): Swift.Bool;
    /**
     * The view controller’s delegate.
     */
    delegate: PassKit.PKPaymentAuthorizationViewControllerDelegate
    /**
     * Initializes and returns a payment authorization view controller.
     * @paramLabel paymentRequest
     */
    constructor(paymentRequest: PassKit.PKPaymentRequest);
    /**
     * Initializes and returns a payment authorization view controller.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Initializes and returns a payment authorization view controller.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes and returns a payment authorization view controller.
     */
    constructor();
}