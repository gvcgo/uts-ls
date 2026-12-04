export * from "./Confirmation"

import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A representation of the user interaction for secure PIN change operations on a Smart Card reader.
 */
export class TKSmartCardUserInteractionForSecurePINChange extends CryptoTokenKit.TKSmartCardUserInteractionForPINOperation{
    /**
     * The way PIN confirmation is requested. 
 by default.
     */
    pinConfirmation: CryptoTokenKit.TKSmartCardUserInteractionForSecurePINChange.Confirmation
    constructor();
}