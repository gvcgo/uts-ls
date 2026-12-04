import * as ObjectiveC from 'ObjectiveC';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A representation of common aspects of services offered by a peripheral.
 */
export class CBAttribute extends ObjectiveC.NSObject{
    /**
     * The Bluetooth-specific UUID of the attribute.
     */
    uuid: CoreBluetooth.CBUUID
}