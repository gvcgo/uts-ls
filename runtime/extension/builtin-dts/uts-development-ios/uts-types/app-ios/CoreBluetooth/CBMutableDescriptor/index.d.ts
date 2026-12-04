import * as ObjectiveC from 'ObjectiveC';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * An object that provides additional information about a local peripheral’s characteristic.
 */
export class CBMutableDescriptor extends CoreBluetooth.CBDescriptor{
    /**
     * Creates a mutable descriptor with a specified value.
     * @paramLabel type
     * @paramLabel value
     */
    constructor(type: CoreBluetooth.CBUUID, value: any);
}