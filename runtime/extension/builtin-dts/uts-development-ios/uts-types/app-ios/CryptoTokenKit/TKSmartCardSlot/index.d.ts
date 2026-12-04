export * from "./State"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * A single smart card reader slot in the system.
 */
export class TKSmartCardSlot extends ObjectiveC.NSObject{
    /**
     * The current state of the Smart Card reader slot.
     */
    state: CryptoTokenKit.TKSmartCardSlot.State
    /**
     * The ATR (Answer to Reset) of the inserted Smart Card, or 
 if no Smart Card is inserted or the inserted Smart Card is mute.
     */
    atr: CryptoTokenKit.TKSmartCardATR
    /**
     * The name of the Smart Card reader slot.
     */
    name: Swift.String
    /**
     * The maximum length of input APDU (Application Protocol Data Unit) that the Smart Card reader slot is able to transfer to the Smart Card.
     */
    maxInputLength: Swift.Int
    /**
     * The maximum length of output APDU (Application Protocol Data Unit) that the Smart Card reader slot is able to transfer from the Smart Card.
     */
    maxOutputLength: Swift.Int
    /**
     * Creates a new 
 object representing the currently inserted Smart Card.
     */
    makeSmartCard(): CryptoTokenKit.TKSmartCard;
    constructor();
}