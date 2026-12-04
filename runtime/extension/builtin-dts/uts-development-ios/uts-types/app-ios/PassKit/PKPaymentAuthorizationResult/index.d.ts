import * as ObjectiveC from 'ObjectiveC';
import * as PassKit from 'PassKit';

/**
 * An object that reports the status code and errors for a payment authorization request.
 */
export class PKPaymentAuthorizationResult extends ObjectiveC.NSObject{
    /**
     * Initialize the result with the status code and list of errors.
     * @paramLabel status
     * @paramLabel errors
     */
    constructor(status: PassKit.PKPaymentAuthorizationStatus, errors: Error[]);
    /**
     * Payment authorization general status.
     */
    status: PassKit.PKPaymentAuthorizationStatus
    /**
     * List of errors in the Apple Pay sheet.
     */
    errors: 
    orderDetails: PassKit.PKPaymentOrderDetails
    /**
     * Initialize the result with the status code and list of errors.
     */
    constructor();
}