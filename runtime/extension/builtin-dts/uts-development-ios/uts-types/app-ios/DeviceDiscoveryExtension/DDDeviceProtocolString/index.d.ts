import * as Swift from 'Swift';
import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';

export class DDDeviceProtocolString{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    static invalid: DeviceDiscoveryExtension.DDDeviceProtocolString
    static dial: DeviceDiscoveryExtension.DDDeviceProtocolString
}