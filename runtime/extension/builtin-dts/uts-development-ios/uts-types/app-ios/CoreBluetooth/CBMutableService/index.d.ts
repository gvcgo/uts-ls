import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreBluetooth from 'CoreBluetooth';

/**
 * A service with writeable property values.
 */
export class CBMutableService extends CoreBluetooth.CBService{
    /**
     * A list of included services.
     */
    includedServices: CoreBluetooth.CBService[]
    /**
     * A list of characteristics of a service.
     */
    characteristics: CoreBluetooth.CBCharacteristic[]
    /**
     * Creates a newly initialized mutable service specified by UUID and service type.
     * @paramLabel type
     * @paramLabel primary
     */
    constructor(type: CoreBluetooth.CBUUID, primary: Swift.Bool);
}