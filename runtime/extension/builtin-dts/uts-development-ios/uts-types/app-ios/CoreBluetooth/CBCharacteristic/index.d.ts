import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A characteristic of a remote peripheral’s service.
 */
export class CBCharacteristic extends CoreBluetooth.CBAttribute{
    /**
     * The service to which this characteristic belongs.
     */
    service: CoreBluetooth.CBService
    /**
     * The properties of the characteristic.
     */
    properties: CoreBluetooth.CBCharacteristicProperties
    /**
     * The value of the characteristic.
     */
    value: Foundation.Data
    /**
     * A list of the descriptors discovered in this characteristic.
     */
    descriptors: CoreBluetooth.CBDescriptor[]
    /**
     * A Boolean value that indicates whether the characteristic the service broadcasts this characteristic.
     */
    isBroadcasted: Swift.Bool
    /**
     * A Boolean value that indicates whether the characteristic is currently notifying a subscribed central of its value.
     */
    isNotifying: Swift.Bool
}