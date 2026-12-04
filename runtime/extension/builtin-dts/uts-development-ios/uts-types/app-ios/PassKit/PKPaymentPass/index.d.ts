import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';

/**
 * An object that represents a provisioned payment card for in-app payments.
 */
export class PKPaymentPass extends PassKit.PKSecureElementPass{
    /**
     * The current activation state of the pass.
     */
    activationState: PassKit.PKPaymentPassActivationState
    /**
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    constructor();
}