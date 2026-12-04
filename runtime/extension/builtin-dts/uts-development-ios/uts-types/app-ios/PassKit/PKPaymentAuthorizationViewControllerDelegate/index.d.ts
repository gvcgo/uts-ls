import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Methods that let you respond to user interactions with your payment authorization view controller.
 */
export interface PKPaymentAuthorizationViewControllerDelegate<PKPaymentAuthorizationViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that payment authorization finished.
     * @paramLabel _
     */
    paymentAuthorizationViewControllerDidFinish<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didAuthorizePayment
     * @paramLabel handler
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didAuthorizePayment: PassKit.PKPayment, handler: (param0: (PassKit.PKPaymentAuthorizationResult))=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didAuthorizePayment
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didAuthorizePayment: PassKit.PKPayment): PassKit.PKPaymentAuthorizationResult;
    /**
     * Tells the delegate that the user is authorizing the payment request.
     * @paramLabel _
     */
    paymentAuthorizationViewControllerWillAuthorizePayment<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didRequestMerchantSessionUpdate
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didRequestMerchantSessionUpdate: (param0: (PassKit.PKPaymentRequestMerchantSessionUpdate))=> void): void;
    /**
     * @paramLabel controller
     */
    paymentAuthorizationViewControllerDidRequestMerchantSessionUpdate<PKPaymentAuthorizationViewControllerDelegate>(controller: PassKit.PKPaymentAuthorizationViewController): PassKit.PKPaymentRequestMerchantSessionUpdate;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didChangeCouponCode
     * @paramLabel handler
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didChangeCouponCode: Swift.String, handler: (param0: (PassKit.PKPaymentRequestCouponCodeUpdate))=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didChangeCouponCode
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didChangeCouponCode: Swift.String): PassKit.PKPaymentRequestCouponCodeUpdate;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelect
     * @paramLabel handler
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelect: PassKit.PKShippingMethod, handler: (param0: (PassKit.PKPaymentRequestShippingMethodUpdate))=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelect
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelect: PassKit.PKShippingMethod): PassKit.PKPaymentRequestShippingMethodUpdate;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelectShippingContact
     * @paramLabel handler
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelectShippingContact: PassKit.PKContact, handler: (param0: (PassKit.PKPaymentRequestShippingContactUpdate))=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelectShippingContact
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelectShippingContact: PassKit.PKContact): PassKit.PKPaymentRequestShippingContactUpdate;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelect
     * @paramLabel handler
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelect: PassKit.PKPaymentMethod, handler: (param0: (PassKit.PKPaymentRequestPaymentMethodUpdate))=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelect
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelect: PassKit.PKPaymentMethod): PassKit.PKPaymentRequestPaymentMethodUpdate;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didAuthorizePayment
     * @paramLabel completion
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didAuthorizePayment: PassKit.PKPayment, completion: (param0: (PassKit.PKPaymentAuthorizationStatus))=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelect
     * @paramLabel completion
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelect: PassKit.PKShippingMethod, completion: (param0: [PassKit.PKPaymentAuthorizationStatus, PassKit.PKPaymentSummaryItem[]])=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelectShippingAddress
     * @paramLabel completion
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelectShippingAddress: AnyObject, completion: (param0: [PassKit.PKPaymentAuthorizationStatus, PassKit.PKShippingMethod[], PassKit.PKPaymentSummaryItem[]])=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelectShippingContact
     * @paramLabel completion
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelectShippingContact: PassKit.PKContact, completion: (param0: [PassKit.PKPaymentAuthorizationStatus, PassKit.PKShippingMethod[], PassKit.PKPaymentSummaryItem[]])=> void): void;
    /**
     * Tells the delegate that the user selected a shipping address.
     * @paramLabel _
     * @paramLabel didSelect
     * @paramLabel completion
     */
    paymentAuthorizationViewController<PKPaymentAuthorizationViewControllerDelegate>(param1: PassKit.PKPaymentAuthorizationViewController, didSelect: PassKit.PKPaymentMethod, completion: (param0: (PassKit.PKPaymentSummaryItem[]))=> void): void;
}