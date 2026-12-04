import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * An interface to all available smart card reader slots.
 */
export class TKSmartCardSlotManager extends ObjectiveC.NSObject{
    /**
     * The shared singleton Smart Card reader slot manager.
     */
    static default: CryptoTokenKit.TKSmartCardSlotManager
    /**
     * A list of identifiers for all the Smart Card reader slots available to the system.
     */
    slotNames: Swift.String[]
    /**
     * Asynchronously calls a block with a Smart Card reader slot for a specified name.
     * @paramLabel withName
     * @paramLabel reply
     */
    getSlot(withName: Swift.String, reply: (param0: (CryptoTokenKit.TKSmartCardSlot))=> void): void;
    /**
     * Asynchronously calls a block with a Smart Card reader slot for a specified name.
     * @paramLabel withName
     */
    getSlot(withName: Swift.String): CryptoTokenKit.TKSmartCardSlot;
    /**
     * Returns the Smart Card slot with a given name.
     * @paramLabel _
     */
    slotNamed(param1: Swift.String): CryptoTokenKit.TKSmartCardSlot;
    constructor();
}