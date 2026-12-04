import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * An object that presents a sheet that prompts the user to authorize a payment request. 
 */
export class PKPaymentAuthorizationController extends ObjectiveC.NSObject{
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
     * The controller’s delegate.
     */
    delegate: PassKit.PKPaymentAuthorizationControllerDelegate
    /**
     * Initializes and returns a payment authorization controller.
     * @paramLabel paymentRequest
     */
    constructor(paymentRequest: PassKit.PKPaymentRequest);
    /**
     * Presents the payment sheet modally over your app.
     * @paramLabel completion
     */
    present(completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Presents the payment sheet modally over your app.
     */
    present(): Swift.Bool;
    /**
     * Dismisses the payment sheet.
     * @paramLabel completion
     */
    dismiss(completion: (param0: void)=> void): void;
    /**
     * Dismisses the payment sheet.
     */
    dismiss(): void;
    /**
     * Initializes and returns a payment authorization controller.
     */
    constructor();
}