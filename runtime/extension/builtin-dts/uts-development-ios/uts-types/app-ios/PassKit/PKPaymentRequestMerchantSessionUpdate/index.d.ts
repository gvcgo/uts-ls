import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * An object that updates a payment request with a merchant validation.
 */
export class PKPaymentRequestMerchantSessionUpdate extends ObjectiveC.NSObject{
    /**
     * Creates a payment method update with the specified status and merchant session.
     * @paramLabel status
     * @paramLabel merchantSession
     */
    constructor(status: PassKit.PKPaymentAuthorizationStatus, merchantSession: PassKit.PKPaymentMerchantSession);
    /**
     * The current authorization status for the payment.
     */
    status: PassKit.PKPaymentAuthorizationStatus
    /**
     * An object that validates the identity of a merchant for the payment request.
     */
    session: PassKit.PKPaymentMerchantSession
    /**
     * Creates a payment method update with the specified status and merchant session.
     */
    constructor();
}