export * from "./Completion"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A representation of user interaction for secure PIN operations on a Smart Card reader.
 */
export class TKSmartCardUserInteractionForPINOperation extends CryptoTokenKit.TKSmartCardUserInteraction{
    /**
     * The conditions under which PIN entry should be considered complete.
     */
    pinCompletion: CryptoTokenKit.TKSmartCardUserInteractionForPINOperation.Completion
    /**
     * A list of message indices referring to a predefined message table, used to specify the type and number of messages displayed during the PIN operation. 
 by default.
     */
    pinMessageIndices: Foundation.NSNumber[]
    /**
     * The locale for the displayed messages. If 
, the user’s current locale is used. By default, this value is the current locale of the system.
     */
    locale: Foundation.Locale
    /**
     * The SW1-SW2 status bytes.
     */
    resultSW: Swift.UInt16
    /**
     * The returned data without SW1-SW2 bytes, if any.
     */
    resultData: Foundation.Data
    constructor();
}