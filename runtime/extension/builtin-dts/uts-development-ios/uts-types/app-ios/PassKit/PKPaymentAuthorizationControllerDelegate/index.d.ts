import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as PassKit from 'PassKit';

/**
 * Methods that let you respond to user interactions with your payment authorization controller.
 */
export interface PKPaymentAuthorizationControllerDelegate<PKPaymentAuthorizationControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that payment authorization has completed.
     * @paramLabel _
     */
    paymentAuthorizationControllerDidFinish<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didAuthorizePayment
     * @paramLabel handler
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didAuthorizePayment: PassKit.PKPayment, handler: (param0: (PassKit.PKPaymentAuthorizationResult))=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didAuthorizePayment
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didAuthorizePayment: PassKit.PKPayment): PassKit.PKPaymentAuthorizationResult;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didAuthorizePayment
     * @paramLabel completion
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didAuthorizePayment: PassKit.PKPayment, completion: (param0: (PassKit.PKPaymentAuthorizationStatus))=> void): void;
    /**
     * Tells the delegate that the user is authorizing the payment request.
     * @paramLabel _
     */
    paymentAuthorizationControllerWillAuthorizePayment<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didRequestMerchantSessionUpdate
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didRequestMerchantSessionUpdate: (param0: (PassKit.PKPaymentRequestMerchantSessionUpdate))=> void): void;
    /**
     * @paramLabel controller
     */
    paymentAuthorizationControllerDidRequestMerchantSessionUpdate<PKPaymentAuthorizationControllerDelegate>(controller: PassKit.PKPaymentAuthorizationController): PassKit.PKPaymentRequestMerchantSessionUpdate;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didChangeCouponCode
     * @paramLabel handler
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didChangeCouponCode: Swift.String, handler: (param0: (PassKit.PKPaymentRequestCouponCodeUpdate))=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didChangeCouponCode
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didChangeCouponCode: Swift.String): PassKit.PKPaymentRequestCouponCodeUpdate;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectShippingMethod
     * @paramLabel handler
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectShippingMethod: PassKit.PKShippingMethod, handler: (param0: (PassKit.PKPaymentRequestShippingMethodUpdate))=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectShippingMethod
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectShippingMethod: PassKit.PKShippingMethod): PassKit.PKPaymentRequestShippingMethodUpdate;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectShippingContact
     * @paramLabel handler
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectShippingContact: PassKit.PKContact, handler: (param0: (PassKit.PKPaymentRequestShippingContactUpdate))=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectShippingContact
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectShippingContact: PassKit.PKContact): PassKit.PKPaymentRequestShippingContactUpdate;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectPaymentMethod
     * @paramLabel handler
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectPaymentMethod: PassKit.PKPaymentMethod, handler: (param0: (PassKit.PKPaymentRequestPaymentMethodUpdate))=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectPaymentMethod
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectPaymentMethod: PassKit.PKPaymentMethod): PassKit.PKPaymentRequestPaymentMethodUpdate;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectShippingMethod
     * @paramLabel completion
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectShippingMethod: PassKit.PKShippingMethod, completion: (param0: [PassKit.PKPaymentAuthorizationStatus, PassKit.PKPaymentSummaryItem[]])=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectShippingContact
     * @paramLabel completion
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectShippingContact: PassKit.PKContact, completion: (param0: [PassKit.PKPaymentAuthorizationStatus, PassKit.PKShippingMethod[], PassKit.PKPaymentSummaryItem[]])=> void): void;
    /**
     * Tells the delegate that the user authorized the payment request, and asks for a result. 
     * @paramLabel _
     * @paramLabel didSelectPaymentMethod
     * @paramLabel completion
     */
    paymentAuthorizationController<PKPaymentAuthorizationControllerDelegate>(param1: PassKit.PKPaymentAuthorizationController, didSelectPaymentMethod: PassKit.PKPaymentMethod, completion: (param0: (PassKit.PKPaymentSummaryItem[]))=> void): void;
    /**
     * Returns the window in which to present a payment authorization sheet.
     * @paramLabel for
     */
    presentationWindow<PKPaymentAuthorizationControllerDelegate>(_for: PassKit.PKPaymentAuthorizationController): UIKit.UIWindow;
}