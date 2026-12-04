import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A characteristic of a local peripheral’s service.
 */
export class CBMutableCharacteristic extends CoreBluetooth.CBCharacteristic{
    /**
     * The permissions of the characteristic value.
     */
    permissions: CoreBluetooth.CBAttributePermissions
    /**
     * A list of centrals that are currently subscribed to the characteristic’s value.
     */
    subscribedCentrals: CoreBluetooth.CBCentral[]
    /**
     * The properties of the characteristic.
     */
    properties: CoreBluetooth.CBCharacteristicProperties
    /**
     * The value of the characteristic.
     */
    value: Foundation.Data
    /**
     * An array of the characteristic’s descriptors.
     */
    descriptors: CoreBluetooth.CBDescriptor[]
    /**
     * Creates a mutable characteristic with specified permissions, properties, and value.
     * @paramLabel type
     * @paramLabel properties
     * @paramLabel value
     * @paramLabel permissions
     */
    constructor(type: CoreBluetooth.CBUUID, properties: CoreBluetooth.CBCharacteristicProperties, value: Foundation.Data, permissions: CoreBluetooth.CBAttributePermissions);
}