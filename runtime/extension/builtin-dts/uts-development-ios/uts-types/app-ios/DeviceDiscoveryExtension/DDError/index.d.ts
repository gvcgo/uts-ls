export * from "./Code"

import * as Swift from 'Swift';
import * as DeviceDiscoveryExtension from 'DeviceDiscoveryExtension';
import * as Foundation from 'Foundation';

export class DDError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static success: DeviceDiscoveryExtension.DDError.Code
    static unknown: DeviceDiscoveryExtension.DDError.Code
    static badParameter: DeviceDiscoveryExtension.DDError.Code
    static unsupported: DeviceDiscoveryExtension.DDError.Code
    static timeout: DeviceDiscoveryExtension.DDError.Code
    static internal: DeviceDiscoveryExtension.DDError.Code
    static missingEntitlement: DeviceDiscoveryExtension.DDError.Code
    static permission: DeviceDiscoveryExtension.DDError.Code
    static next: DeviceDiscoveryExtension.DDError.Code
}