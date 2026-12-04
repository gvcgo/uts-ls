export * from "./PassActivationState"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as PassKit from 'PassKit';
import * as Swift from 'Swift';

/**
 * A pass with a credential that the device stores in a certified payment information chip.
 */
export class PKSecureElementPass extends PassKit.PKPass{
    /**
     * An opaque value that identifies the primary account number that funds the pass’s transactions.
     */
    primaryAccountIdentifier: Swift.String
    /**
     * A display-ready version of the primary account number.
     */
    primaryAccountNumberSuffix: Swift.String
    /**
     * The unique identifier for the device-specific account number.
     */
    deviceAccountIdentifier: Swift.String
    /**
     * A display-ready version of the device-specific account number.
     */
    deviceAccountNumberSuffix: Swift.String
    /**
     * The activation state of the pass.
     */
    passActivationState: PassKit.PKSecureElementPass.PassActivationState
    /**
     * An opaque value for the pass.
     */
    devicePassIdentifier: Swift.String
    /**
     * The unique identifier of the paired terminal.
     */
    pairedTerminalIdentifier: Swift.String
    /**
     * @paramLabel data
     */
    constructor(data: Foundation.Data);
    constructor();
}