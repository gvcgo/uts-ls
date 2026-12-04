import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A collection of data and associated behaviors that accomplish a function or feature of a device.
 */
export class CBService extends CoreBluetooth.CBAttribute{
    /**
     * The peripheral to which this service belongs.
     */
    peripheral: CoreBluetooth.CBPeripheral
    /**
     * A Boolean value that indicates whether the type of service is primary or secondary.
     */
    isPrimary: Swift.Bool
    /**
     * A list of included services discovered in this service.
     */
    includedServices: CoreBluetooth.CBService[]
    /**
     * A list of characteristics discovered in this service.
     */
    characteristics: CoreBluetooth.CBCharacteristic[]
}