import * as ObjectiveC from 'ObjectiveC';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * An object that provides further information about a remote peripheral’s characteristic.
 */
export class CBDescriptor extends CoreBluetooth.CBAttribute{
    /**
     * The characteristic to which this descriptor belongs.
     */
    characteristic: CoreBluetooth.CBCharacteristic
    /**
     * The value of the descriptor.
     */
    value: any
}