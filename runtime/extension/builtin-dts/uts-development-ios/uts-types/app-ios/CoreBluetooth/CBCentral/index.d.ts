import * as ObjectiveC from 'ObjectiveC';
import * as CoreBluetooth from 'CoreBluetooth';
import * as Swift from 'Swift';

/**
 * A remote device connected to a local app, which is acting as a peripheral.
 */
export class CBCentral extends CoreBluetooth.CBPeer{
    /**
     * The maximum amount of data, in bytes, that the central can receive in a single notification or indication.
     */
    maximumUpdateValueLength: Swift.Int
}