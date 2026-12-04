import * as Swift from 'Swift';
import * as Matter from 'Matter';

export class MTRNetworkCommissioningWiFiSecurity{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt8);
    rawValue: Swift.UInt8
    static unencrypted: Matter.MTRNetworkCommissioningWiFiSecurity
    static wepPersonal: Matter.MTRNetworkCommissioningWiFiSecurity
    static wpaPersonal: Matter.MTRNetworkCommissioningWiFiSecurity
    static wpa2Personal: Matter.MTRNetworkCommissioningWiFiSecurity
    static wpa3Personal: Matter.MTRNetworkCommissioningWiFiSecurity
}