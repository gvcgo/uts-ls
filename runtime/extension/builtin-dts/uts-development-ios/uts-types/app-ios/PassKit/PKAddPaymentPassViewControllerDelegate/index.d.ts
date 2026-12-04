import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * Methods that let the system prompt you for an add payment request, and inform you when a request has succeeded or failed.
 */
export interface PKAddPaymentPassViewControllerDelegate<PKAddPaymentPassViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate to create an add payment request.
     * @paramLabel _
     * @paramLabel generateRequestWithCertificateChain
     * @paramLabel nonce
     * @paramLabel nonceSignature
     * @paramLabel completionHandler
     */
    addPaymentPassViewController<PKAddPaymentPassViewControllerDelegate>(param1: PassKit.PKAddPaymentPassViewController, generateRequestWithCertificateChain: Foundation.Data[], nonce: Foundation.Data, nonceSignature: Foundation.Data, completionHandler: (param0: (PassKit.PKAddPaymentPassRequest))=> void): void;
    /**
     * Asks the delegate to create an add payment request.
     * @paramLabel _
     * @paramLabel generateRequestWithCertificateChain
     * @paramLabel nonce
     * @paramLabel nonceSignature
     */
    addPaymentPassViewController<PKAddPaymentPassViewControllerDelegate>(param1: PassKit.PKAddPaymentPassViewController, generateRequestWithCertificateChain: Foundation.Data[], nonce: Foundation.Data, nonceSignature: Foundation.Data): PassKit.PKAddPaymentPassRequest;
    /**
     * Asks the delegate to create an add payment request.
     * @paramLabel _
     * @paramLabel didFinishAdding
     * @paramLabel error
     */
    addPaymentPassViewController<PKAddPaymentPassViewControllerDelegate>(param1: PassKit.PKAddPaymentPassViewController, didFinishAdding: PassKit.PKPaymentPass, error: Error): void;
}