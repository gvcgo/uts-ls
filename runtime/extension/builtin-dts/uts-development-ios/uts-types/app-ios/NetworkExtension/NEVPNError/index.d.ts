export * from "./Code"

import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * Information about an error encountered while configuring or using a VPN. 
 */
export class NEVPNError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * The VPN error domain.
     */
    static errorDomain: Swift.String
    /**
     * An error code that indicates the VPN configuration associated with the VPN manager object is invalid.
     */
    static configurationInvalid: NetworkExtension.NEVPNError.Code
    /**
     * An error code that indicates the VPN configuration associated with the VPN manager isn’t enabled.
     */
    static configurationDisabled: NetworkExtension.NEVPNError.Code
    /**
     * An error code that indicates the connection to the VPN server failed.
     */
    static connectionFailed: NetworkExtension.NEVPNError.Code
    /**
     * An error code that indicates another process modfied the VPN configuration since the last time the app loaded the configuration.
     */
    static configurationStale: NetworkExtension.NEVPNError.Code
    /**
     * An error code that indicates an error occurred while reading or writing the Network Extension preferences.
     */
    static configurationReadWriteFailed: NetworkExtension.NEVPNError.Code
    /**
     * An error code that indicates that unspecified error occurred.
     */
    static configurationUnknown: NetworkExtension.NEVPNError.Code
}